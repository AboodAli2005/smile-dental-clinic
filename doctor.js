
/* ==========================================================================
   Smile Dental Clinic — Doctor Notifications Portal (/doctor)
   Polls Neon Postgres via /api/notifications and manages booking alerts.
   ========================================================================== */

(function () {
  'use strict';

  const TRANSLATIONS = {
    en: {
      page_title: 'Smile — Doctor Notifications Portal',
      brand_aria: 'Smile Home',
      lang_btn: 'AR',
      back_to_clinic: 'Back to Clinic',
      live_badge: 'Live · Auto-refreshes every 8s',
      portal_title: 'Doctor Notifications Portal',
      portal_sub: 'Instant notifications and patient booking details synced directly with Neon Postgres.',
      stat_unread: 'Unread Alerts',
      stat_confirmed: 'Confirmed',
      stat_total: 'Total Bookings',
      filter_aria: 'Filter by doctor',
      filter_all: 'All Doctors',
      doc1_name: 'Dr. Sarah Al-Mansoor',
      doc2_name: 'Dr. Omar Haddad',
      doc3_name: 'Dr. Leila Farouk',
      mark_all_read: 'Mark All Read',
      refresh_btn: 'Refresh',
      badge_new: 'New Alert',
      status_confirmed: 'Confirmed',
      status_completed: 'Completed',
      status_cancelled: 'Cancelled',
      lbl_patient: 'Patient Name',
      lbl_phone: 'Phone Number',
      lbl_service: 'Service',
      lbl_doctor: 'Assigned Doctor',
      lbl_when: 'Day, Date & Time',
      btn_mark_read: 'Mark as Read',
      btn_complete: 'Mark Completed',
      btn_cancel: 'Cancel & Free Slot',
      btn_whatsapp: 'WhatsApp Patient',
      empty_msg: 'No booking notifications yet. New patient appointments will appear here automatically.',
      toast_new_alert: 'New patient booking notification received!',
      services: {
        Whitening: 'Whitening',
        Implants: 'Implants',
        Aligners: 'Aligners',
        'Root Canal': 'Root Canal',
        Cleaning: 'Cleaning',
        'Kids Dentistry': 'Kids Dentistry'
      }
    },
    ar: {
      page_title: 'Smile — بوابة إشعارات الدكتور',
      brand_aria: 'الصفحة الرئيسية لعيادة Smile',
      lang_btn: 'EN',
      back_to_clinic: 'العودة للعيادة',
      live_badge: 'مباشر · يتحدث تلقائياً كل 8 ثوانٍ',
      portal_title: 'بوابة إشعارات الدكتور',
      portal_sub: 'إشعارات فورية وتفاصيل حجوزات المرضى مرتبطة مباشرة بقاعدة بيانات Neon Postgres.',
      stat_unread: 'إشعارات جديدة',
      stat_confirmed: 'حالات مؤكدة',
      stat_total: 'إجمالي الحجوزات',
      filter_aria: 'تصفية حسب الطبيب',
      filter_all: 'جميع الأطباء',
      doc1_name: 'د. سارة المنصور',
      doc2_name: 'د. عمر حداد',
      doc3_name: 'د. ليلى فاروق',
      mark_all_read: 'تحديد الكل كمقروء',
      refresh_btn: 'تحديث',
      badge_new: 'إشعار جديد',
      status_confirmed: 'مؤكد',
      status_completed: 'مكتمل',
      status_cancelled: 'ملغي',
      lbl_patient: 'اسم المريض',
      lbl_phone: 'رقم الهاتف',
      lbl_service: 'الخدمة المطلوبة',
      lbl_doctor: 'الطبيب المختص',
      lbl_when: 'اليوم والتاريخ والساعة',
      btn_mark_read: 'تحديد كمقروء',
      btn_complete: 'تمت الزيارة',
      btn_cancel: 'إلغاء وإتاحة الموعد',
      btn_whatsapp: 'مراسلة عبر واتساب',
      empty_msg: 'لا توجد إشعارات حجوزات حتى الآن. ستظهر أي حجوزات جديدة تلقائياً فور إرسالها.',
      toast_new_alert: 'وصل إشعار حجز مريض جديد الآن!',
      services: {
        Whitening: 'تبييض الأسنان',
        Implants: 'زراعة الأسنان',
        Aligners: 'التقويم الشفاف',
        'Root Canal': 'علاج الجذور',
        Cleaning: 'تنظيف الأسنان',
        'Kids Dentistry': 'أسنان الأطفال'
      }
    }
  };

  const DOCTOR_KEYS = {
    sarah: 'doc1_name',
    omar: 'doc2_name',
    leila: 'doc3_name'
  };

  let currentLang = 'ar';
  let currentDoctorFilter = 'all';
  let cachedPayload = {
    notifications: [],
    summary: { total: 0, unreadCount: 0, confirmedCount: 0 }
  };
  let lastKnownMaxId = 0;

  function formatTimestamp(iso) {
    if (!iso) return '';
    try {
      const date = new Date(iso);
      return date.toLocaleString(currentLang === 'ar' ? 'ar-AE' : 'en-US', {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch (_) {
      return '';
    }
  }

  function showToast(msg) {
    const toast = document.getElementById('portal-toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    window.setTimeout(() => {
      toast.hidden = true;
    }, 5000);
  }

  function createDetailCell(label, value, isLinkHref) {
    const cell = document.createElement('div');
    cell.className = 'notif-detail-item';

    const lbl = document.createElement('span');
    lbl.className = 'notif-detail-lbl';
    lbl.textContent = label;

    let valEl;
    if (isLinkHref) {
      valEl = document.createElement('a');
      valEl.className = 'notif-detail-val';
      valEl.href = isLinkHref;
      valEl.dir = 'ltr';
      valEl.textContent = value;
    } else {
      valEl = document.createElement('span');
      valEl.className = 'notif-detail-val';
      valEl.textContent = value;
    }

    cell.appendChild(lbl);
    cell.appendChild(valEl);
    return cell;
  }

  function renderNotifications() {
    const dict = TRANSLATIONS[currentLang];
    const listEl = document.getElementById('notifications-list');
    const unreadEl = document.getElementById('stat-unread');
    const confirmedEl = document.getElementById('stat-confirmed');
    const totalEl = document.getElementById('stat-total');
    if (!listEl) return;

    const summary = cachedPayload.summary || { total: 0, unreadCount: 0, confirmedCount: 0 };
    if (unreadEl) unreadEl.textContent = String(summary.unreadCount || 0);
    if (confirmedEl) confirmedEl.textContent = String(summary.confirmedCount || 0);
    if (totalEl) totalEl.textContent = String(summary.total || 0);

    listEl.textContent = '';
    const items = cachedPayload.notifications || [];

    if (items.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'notif-empty';
      empty.textContent = dict.empty_msg;
      listEl.appendChild(empty);
      return;
    }

    items.forEach((item) => {
      const card = document.createElement('article');
      card.className = 'notif-card';
      if (!item.isRead) card.classList.add('is-unread');
      if (item.appointmentStatus === 'cancelled') card.classList.add('is-cancelled');

      const top = document.createElement('div');
      top.className = 'notif-top';

      const badges = document.createElement('div');
      badges.className = 'notif-badges';

      if (!item.isRead) {
        const newBadge = document.createElement('span');
        newBadge.className = 'notif-badge notif-badge--new';
        newBadge.textContent = dict.badge_new;
        badges.appendChild(newBadge);
      }

      const statusBadge = document.createElement('span');
      statusBadge.className = 'notif-badge';
      if (item.appointmentStatus === 'cancelled') {
        statusBadge.classList.add('notif-badge--cancelled');
        statusBadge.textContent = dict.status_cancelled;
      } else if (item.appointmentStatus === 'completed') {
        statusBadge.classList.add('notif-badge--status');
        statusBadge.textContent = dict.status_completed;
      } else {
        statusBadge.classList.add('notif-badge--status');
        statusBadge.textContent = dict.status_confirmed;
      }
      badges.appendChild(statusBadge);

      const timeEl = document.createElement('span');
      timeEl.className = 'notif-time-ago';
      timeEl.textContent = formatTimestamp(item.createdAt);

      top.appendChild(badges);
      top.appendChild(timeEl);
      card.appendChild(top);

      const msgEl = document.createElement('p');
      msgEl.className = 'notif-message';
      msgEl.textContent = currentLang === 'ar' ? item.messageAr : item.messageEn;
      card.appendChild(msgEl);

      const detailsGrid = document.createElement('div');
      detailsGrid.className = 'notif-details-grid';

      const doctorName = dict[DOCTOR_KEYS[item.doctorKey] || 'doc1_name'];
      const serviceName = dict.services[item.serviceKey] || item.serviceKey;
      const dayName = currentLang === 'ar' ? item.dayNameAr : item.dayNameEn;
      const whenText = `${dayName} ${item.appointmentDate} · ${item.appointmentTime}`;

      detailsGrid.appendChild(createDetailCell(dict.lbl_patient, item.patientName));
      detailsGrid.appendChild(
        createDetailCell(dict.lbl_phone, item.patientPhone, `tel:${item.patientPhone.replace(/\s+/g, '')}`)
      );
      detailsGrid.appendChild(createDetailCell(dict.lbl_service, serviceName));
      detailsGrid.appendChild(createDetailCell(dict.lbl_doctor, doctorName));
      detailsGrid.appendChild(createDetailCell(dict.lbl_when, whenText));
      card.appendChild(detailsGrid);

      const actions = document.createElement('div');
      actions.className = 'notif-actions';

      if (!item.isRead) {
        const readBtn = document.createElement('button');
        readBtn.type = 'button';
        readBtn.className = 'notif-btn notif-btn--primary';
        readBtn.textContent = dict.btn_mark_read;
        readBtn.addEventListener('click', () => markNotificationRead(item.id));
        actions.appendChild(readBtn);
      }

      if (item.appointmentStatus === 'confirmed') {
        const completeBtn = document.createElement('button');
        completeBtn.type = 'button';
        completeBtn.className = 'notif-btn';
        completeBtn.textContent = dict.btn_complete;
        completeBtn.addEventListener('click', () => updateBookingStatus(item.appointmentId, 'completed'));
        actions.appendChild(completeBtn);

        const cancelBtn = document.createElement('button');
        cancelBtn.type = 'button';
        cancelBtn.className = 'notif-btn';
        cancelBtn.textContent = dict.btn_cancel;
        cancelBtn.addEventListener('click', () => updateBookingStatus(item.appointmentId, 'cancelled'));
        actions.appendChild(cancelBtn);
      }

      const cleanDigits = item.patientPhone.replace(/\D/g, '');
      if (cleanDigits.length >= 7) {
        const waBtn = document.createElement('a');
        waBtn.className = 'notif-btn';
        waBtn.target = '_blank';
        waBtn.rel = 'noopener noreferrer';
        const waText =
          currentLang === 'ar'
            ? `مرحباً ${item.patientName}، نؤكد موعدك في عيادة Smile يوم ${dayName} ${item.appointmentDate} الساعة ${item.appointmentTime}.`
            : `Hello ${item.patientName}, confirming your Smile Dental Clinic appointment on ${dayName}, ${item.appointmentDate} at ${item.appointmentTime}.`;
        waBtn.href = `https://wa.me/${cleanDigits}?text=${encodeURIComponent(waText)}`;
        waBtn.textContent = dict.btn_whatsapp;
        actions.appendChild(waBtn);
      }

      card.appendChild(actions);
      listEl.appendChild(card);
    });
  }

  async function fetchNotifications(isPoll) {
    try {
      const res = await fetch(
        `/api/notifications?doctor=${encodeURIComponent(currentDoctorFilter)}`,
        { cache: 'no-store' }
      );
      if (!res.ok) return;
      const data = await res.json();

      const maxId = (data.notifications || []).reduce((max, n) => Math.max(max, n.id || 0), 0);
      if (isPoll && lastKnownMaxId > 0 && maxId > lastKnownMaxId) {
        showToast(TRANSLATIONS[currentLang].toast_new_alert);
      }
      if (maxId > 0) lastKnownMaxId = maxId;

      cachedPayload = data;
      renderNotifications();
    } catch (_) {
      /* Keep current view on transient network glitch */
    }
  }

  async function markNotificationRead(id) {
    await fetch('/api/notifications', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id })
    });
    fetchNotifications(false);
  }

  async function markAllRead() {
    await fetch('/api/notifications', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ markAll: true, doctor: currentDoctorFilter })
    });
    fetchNotifications(false);
  }

  async function updateBookingStatus(appointmentId, status) {
    await fetch('/api/bookings', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: appointmentId, status })
    });
    fetchNotifications(false);
  }

  function applyLanguage(lang) {
    currentLang = lang === 'ar' ? 'ar' : 'en';
    const isAr = currentLang === 'ar';
    const dict = TRANSLATIONS[currentLang];

    document.documentElement.setAttribute('lang', currentLang);
    document.documentElement.setAttribute('dir', isAr ? 'rtl' : 'ltr');
    document.title = dict.page_title;

    const langLabel = document.getElementById('portal-lang-label');
    if (langLabel) langLabel.textContent = dict.lang_btn;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      if (dict[key] !== undefined) el.setAttribute('aria-label', dict[key]);
    });

    renderNotifications();
  }

  document.addEventListener('DOMContentLoaded', () => {
    const langBtn = document.getElementById('portal-lang-toggle');
    if (langBtn) {
      langBtn.addEventListener('click', () => {
        applyLanguage(currentLang === 'en' ? 'ar' : 'en');
      });
    }

    document.querySelectorAll('[data-doctor-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        currentDoctorFilter = btn.getAttribute('data-doctor-filter') || 'all';
        document.querySelectorAll('[data-doctor-filter]').forEach((b) => {
          b.classList.toggle('is-active', b === btn);
        });
        fetchNotifications(false);
      });
    });

    const markAllBtn = document.getElementById('mark-all-btn');
    if (markAllBtn) markAllBtn.addEventListener('click', markAllRead);

    const refreshBtn = document.getElementById('refresh-btn');
    if (refreshBtn) refreshBtn.addEventListener('click', () => fetchNotifications(false));

    applyLanguage('ar');
    fetchNotifications(false);

    window.setInterval(() => {
      if (!document.hidden) {
        fetchNotifications(true);
      }
    }, 8000);

    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) fetchNotifications(true);
    });
  });
})();
