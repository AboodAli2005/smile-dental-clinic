/* ==========================================================================
   Smile Dental Clinic — Vanilla JavaScript Interactions & Bilingual i18n
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. CENTRAL TRANSLATIONS OBJECT (Edit all English & Arabic text here)
     ------------------------------------------------------------------------ */
  const TRANSLATIONS = {
    en: {
      page_title: 'Smile — Modern Dental Clinic',
      skip_link: 'Skip to main content',
      brand_aria: 'Smile Home',
      nav_primary_aria: 'Primary Navigation',
      nav_mobile_aria: 'Mobile Navigation',
      nav_home: 'Home',
      nav_services: 'Services',
      nav_doctors: 'Doctors',
      nav_contact: 'Contact',
      nav_book: 'Book Now',
      lang_button_label: 'AR',
      lang_toggle_aria: 'Switch language to Arabic',
      menu_open_aria: 'Open navigation menu',
      menu_close_aria: 'Close navigation menu',

      hero_badge: 'Modern Gentle Dentistry',
      hero_title: 'Your Smile, Our Passion',
      hero_subtitle: 'Modern dental care in a calm, comfortable space.',
      hero_cta_primary: 'Book Appointment',
      hero_cta_secondary: 'Our Services',
      hero_svg_aria: 'Animated glowing dental smile illustration',
      hero_card_title: 'Pain-Free Digital Care',
      hero_card_sub: '3D Scanning & Gentle Laser',
      rating_aria: '4.9 out of 5 stars',

      services_eyebrow: 'Specialized Treatments',
      services_title: 'Gentle Care for Every Smile',
      services_view_all: 'View All Services',
      srv_whitening: 'Whitening',
      srv_whitening_desc: 'Enamel-safe LED brightening that lifts years of stains in a single calm 45-minute visit.',
      srv_implants: 'Implants',
      srv_implants_desc: '3D-guided biocompatible titanium implants crafted to look, feel, and function like natural teeth.',
      srv_aligners: 'Aligners',
      srv_aligners_desc: 'Crystal-clear removable aligners custom-mapped from digital scans—no messy impressions.',
      srv_rootcanal: 'Root Canal',
      srv_rootcanal_desc: 'Microscopic, pain-managed endodontic care that relieves discomfort and preserves your natural tooth.',
      srv_cleaning: 'Cleaning',
      srv_cleaning_desc: 'Gentle ultrasonic scaling and warm air-polishing to keep gums healthy and breath fresh.',
      srv_kids: 'Kids Dentistry',
      srv_kids_desc: 'Warm, playful checkups and protective sealants designed to build lifelong confidence.',

      stats_aria: 'Clinic statistics',
      stat_years: 'Years of Experience',
      stat_patients: 'Happy Patients',
      stat_doctors: 'Specialist Doctors',
      stat_procedures: 'Successful Procedures',

      ba_eyebrow: 'Real Transformations',
      ba_title: 'See the Difference Precision Makes',
      ba_desc: 'Drag the slider to compare a natural smile before and after our combined clear aligner and LED whitening program.',
      ba_tag1: '6 Months Aligners',
      ba_tag2: '1 Whitening Session',
      ba_before: 'Before',
      ba_after: 'After',
      ba_before_aria: 'Uneven misaligned smile before dental treatment',
      ba_after_aria: 'Bright aligned smile after dental treatment',
      ba_range_aria: 'Before and after smile comparison slider',

      docs_eyebrow: 'Our Specialists',
      docs_title: 'Caring Experts You Can Trust',
      docs_view_all: 'Meet All Doctors',
      doc_details_aria: 'Toggle doctor details',
      doc_book: 'Book Consultation',
      doc1_aria: 'Portrait illustration of Dr. Sarah Al-Mansoor',
      doc1_name: 'Dr. Sarah Al-Mansoor',
      doc1_role: 'Cosmetic & Restorative Dentist',
      doc1_exp: '12 Years Exp.',
      doc1_bio: 'BDS, MSc Aesthetic Dentistry. Specializes in natural-looking porcelain veneers, LED whitening, and minimally invasive restorations.',
      doc2_aria: 'Portrait illustration of Dr. Omar Haddad',
      doc2_name: 'Dr. Omar Haddad',
      doc2_role: 'Orthodontist & Aligners Specialist',
      doc2_exp: '14 Years Exp.',
      doc2_bio: 'Fellow in Orthodontics. Designs 3D digital clear aligner plans for teens and adults seeking discreet, predictable bite harmony.',
      doc3_aria: 'Portrait illustration of Dr. Leila Farouk',
      doc3_name: 'Dr. Leila Farouk',
      doc3_role: 'Pediatric & Preventive Dentist',
      doc3_exp: '9 Years Exp.',
      doc3_bio: 'MSc Pediatric Dentistry. Creates fear-free first dental memories for children with gentle preventive care and parent coaching.',

      test_eyebrow: 'Patient Stories',
      test_title: 'Words From Happy Smiles',
      test_carousel_aria: 'Patient testimonials',
      stars_aria: '5 out of 5 stars',
      prev_test_aria: 'Previous testimonial',
      next_test_aria: 'Next testimonial',
      dots_aria: 'Choose a patient story',
      testimonials: [
        {
          quote: '"I used to dread dental visits, but Smile feels more like a calm wellness lounge. Dr. Sarah explained every step of my whitening session and I felt zero sensitivity."',
          author: 'Nadia Kareem',
          service: 'LED Whitening Patient'
        },
        {
          quote: '"Dr. Omar mapped my clear aligners in 3D during my first visit. Six months later my smile looks completely natural and balanced."',
          author: 'Tariq Al-Zahrani',
          service: 'Clear Aligners Patient'
        },
        {
          quote: '"My daughter actually asks when we are going back to see Dr. Leila! Gentle, patient, and genuinely caring team."',
          author: 'Maha Sulaiman',
          service: 'Kids Dentistry Parent'
        }
      ],

      form_eyebrow: 'Quick Booking',
      form_title: 'Ready for a Brighter Smile?',
      form_desc: 'Leave your details and our care coordinator will confirm your preferred slot within 15 minutes.',
      form_perk1: 'Free digital smile consultation',
      form_perk2: 'Zero-fee rescheduling anytime',
      form_name: 'Full Name',
      form_name_ph: 'Layla Mansour',
      form_phone: 'Phone Number',
      form_phone_ph: '+971 50 123 4567',
      form_service: 'Service',
      form_doctor: 'Preferred Doctor',
      form_date: 'Day & Preferred Date',
      form_time: 'Appointment Time',
      slot_available: 'Available',
      slot_booked: 'Booked',
      slots_loading: 'Checking available times...',
      hours_sat_thu: '9:00 AM – 9:00 PM',
      hours_fri: '2:00 PM – 8:00 PM',
      day_names: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      form_submit: 'Book Appointment',
      form_submitting: 'Confirming Booking...',
      opt_whitening: 'Whitening',
      opt_implants: 'Implants',
      opt_aligners: 'Aligners',
      opt_rootcanal: 'Root Canal',
      opt_cleaning: 'Cleaning',
      opt_kids: 'Kids Dentistry',
      err_name: 'Please enter your full name (at least 2 characters).',
      err_phone: 'Please enter a valid phone number (at least 7 digits).',
      err_service: 'Please select a dental service.',
      err_date_required: 'Please select your preferred appointment date.',
      err_date_past: 'Please choose today or an upcoming date.',
      err_time_required: 'Please choose an available time slot.',
      err_slot_conflict: 'Another patient is already booked with {doctor} on {day} ({date}) at {time}. Please select a different time or date.',
      err_server_generic: 'Could not save your booking right now. Please try again.',
      form_success_title: 'Appointment Confirmed!',
      form_success_detail: 'Thank you, {name}. Booking #{id} for {service} with {doctor} on {day}, {date} at {time} is confirmed.',
      form_doctor_notified: 'An instant notification with your booking details has been sent to the doctor.',
      view_doctor_portal: 'Doctor Portal',
      form_another: 'Book Another Visit',

      footer_tag: 'Modern dental care in a calm, comfortable space.',
      footer_hours_title: 'Working Hours',
      footer_hours_1: 'Sat – Thu: 9:00 AM – 9:00 PM',
      footer_hours_2: 'Fri: 2:00 PM – 8:00 PM',
      footer_loc_title: 'Location & Social',
      footer_loc: 'Al Wasl Boulevard, Building 4, Suite 202',
      footer_phone_aria: 'Call clinic',
      footer_copy: '© 2026 Smile Dental Clinic. All rights reserved.',
      footer_doctor_portal: 'Doctor Notifications Portal',

      whatsapp_aria: 'Chat with Smile on WhatsApp',
      whatsapp_tooltip: 'WhatsApp',
      whatsapp_prefill: 'Hello Smile Dental Clinic, I would like to book an appointment.'
    },

    ar: {
      page_title: 'Smile — عيادة أسنان حديثة',
      skip_link: 'الانتقال إلى المحتوى الرئيسي',
      brand_aria: 'الصفحة الرئيسية لعيادة Smile',
      nav_primary_aria: 'القائمة الرئيسية',
      nav_mobile_aria: 'قائمة الهاتف',
      nav_home: 'الرئيسية',
      nav_services: 'الخدمات',
      nav_doctors: 'الأطباء',
      nav_contact: 'تواصل معنا',
      nav_book: 'احجز الآن',
      lang_button_label: 'EN',
      lang_toggle_aria: 'التبديل إلى اللغة الإنجليزية',
      menu_open_aria: 'فتح قائمة التنقل',
      menu_close_aria: 'إغلاق قائمة التنقل',

      hero_badge: 'رعاية أسنان حديثة ولطيفة',
      hero_title: 'ابتسامتك، شغفنا',
      hero_subtitle: 'رعاية أسنان حديثة في مساحة هادئة ومريحة.',
      hero_cta_primary: 'احجز موعداً',
      hero_cta_secondary: 'خدماتنا',
      hero_svg_aria: 'رسم توضيحي متحرك ومضيء لابتسامة صحية',
      hero_card_title: 'رعاية رقمية بدون ألم',
      hero_card_sub: 'مسح ثلاثي الأبعاد وليزر لطيف',
      rating_aria: 'تقييم 4.9 من 5 نجوم',

      services_eyebrow: 'علاجات متخصصة',
      services_title: 'عناية لطيفة لكل ابتسامة',
      services_view_all: 'عرض جميع الخدمات',
      srv_whitening: 'تبييض الأسنان',
      srv_whitening_desc: 'تفتيح آمن للمينا بتقنية LED يزيل التصبغات في جلسة هادئة لمدة 45 دقيقة.',
      srv_implants: 'زراعة الأسنان',
      srv_implants_desc: 'زراعات تيتانيوم موجهة بتقنية ثلاثية الأبعاد تبدو وتعمل كالأسنان الطبيعية.',
      srv_aligners: 'التقويم الشفاف',
      srv_aligners_desc: 'قوالب شفافة مخصصة بالمسح الرقمي دون الحاجة لطبعات تقليدية مزعجة.',
      srv_rootcanal: 'علاج الجذور',
      srv_rootcanal_desc: 'علاج مجهري لطيف يزيل الألم ويحافظ على أسنانك الطبيعية.',
      srv_cleaning: 'تنظيف الأسنان',
      srv_cleaning_desc: 'تنظيف بالموجات فوق الصوتية وتلميع بالهواء الدافئ لصحة اللثة ونضارة الفم.',
      srv_kids: 'أسنان الأطفال',
      srv_kids_desc: 'فحوصات دافئة وممتعة وطبقة حماية لبناء ثقة الأطفال مدى الحياة.',

      stats_aria: 'إحصائيات العيادة',
      stat_years: 'سنوات الخبرة',
      stat_patients: 'مريض سعيد',
      stat_doctors: 'طبيب مختص',
      stat_procedures: 'إجراء ناجح',

      ba_eyebrow: 'نتائج حقيقية',
      ba_title: 'شاهد الفرق الذي تصنعه الدقة',
      ba_desc: 'اسحب المؤشر للمقارنة بين الابتسامة قبل وبعد برنامج التقويم الشفاف وتبييض LED.',
      ba_tag1: '6 أشهر تقويم شفاف',
      ba_tag2: 'جلسة تبييض واحدة',
      ba_before: 'قبل',
      ba_after: 'بعد',
      ba_before_aria: 'الابتسامة قبل العلاج السني',
      ba_after_aria: 'الابتسامة المتناسقة والمشرقة بعد العلاج',
      ba_range_aria: 'مؤشر المقارنة بين الابتسامة قبل وبعد العلاج',

      docs_eyebrow: 'فريقنا الطبي',
      docs_title: 'خبراء تثق بهم',
      docs_view_all: 'تعرف على جميع الأطباء',
      doc_details_aria: 'عرض أو إخفاء تفاصيل الطبيب',
      doc_book: 'احجز استشارة',
      doc1_aria: 'صورة توضيحية للدكتورة سارة المنصور',
      doc1_name: 'د. سارة المنصور',
      doc1_role: 'تجميل وترميم الأسنان',
      doc1_exp: '12 سنة خبرة',
      doc1_bio: 'ماجستير طب الأسنان التجميلي. متخصصة في القشور الخزفية الطبيعية وتبييض الأسنان بالليزر والترميم الدقيق.',
      doc2_aria: 'صورة توضيحية للدكتور عمر حداد',
      doc2_name: 'د. عمر حداد',
      doc2_role: 'تقويم الأسنان والتقويم الشفاف',
      doc2_exp: '14 سنة خبرة',
      doc2_bio: 'زمالة في تقويم الأسنان. يصمم خطط التقويم الشفاف ثلاثية الأبعاد لليافعين والكبار لتناغم طبيعي ومريح.',
      doc3_aria: 'صورة توضيحية للدكتورة ليلى فاروق',
      doc3_name: 'د. ليلى فاروق',
      doc3_role: 'طب أسنان الأطفال والوقاية',
      doc3_exp: '9 سنوات خبرة',
      doc3_bio: 'ماجستير طب أسنان الأطفال. تمنح الأطفال ذكريات طبية هادئة وخالية من الخوف مع رعاية وقائية شاملة.',

      test_eyebrow: 'قصص المرضى',
      test_title: 'كلمات من ابتسامات سعيدة',
      test_carousel_aria: 'آراء المرضى',
      stars_aria: 'تقييم 5 من 5 نجوم',
      prev_test_aria: 'التقييم السابق',
      next_test_aria: 'التقييم التالي',
      dots_aria: 'اختر قصة مريض',
      testimonials: [
        {
          quote: '"كنت أخشى زيارة طبيب الأسنان، لكن Smile أشعرني وكأنني في صالة استرخاء هادئة. شرحت د. سارة كل خطوة في جلسة التبييض دون أي حساسية."',
          author: 'نادية كريم',
          service: 'تبييض الأسنان بتقنية LED'
        },
        {
          quote: '"قام د. عمر بتصميم تقويمي الشفاف بتقنية ثلاثية الأبعاد من الزيارة الأولى. بعد ستة أشهر أصبحت ابتسامتي طبيعية ومتناسقة تماماً."',
          author: 'طارق الزهراني',
          service: 'التقويم الشفاف'
        },
        {
          quote: '"ابنتي تسألني دائماً متى سنعود لزيارة د. ليلى! فريق لطيف وصبور ويهتم حقاً براحة الأطفال."',
          author: 'مها سليمان',
          service: 'طب أسنان الأطفال'
        }
      ],

      form_eyebrow: 'حجز سريع',
      form_title: 'مستعد لابتسامة أكثر إشراقاً؟',
      form_desc: 'اترك بياناتك وسيتواصل معك منسق الرعاية لتأكيد الموعد المناسب خلال 15 دقيقة.',
      form_perk1: 'استشارة رقمية مجانية للابتسامة',
      form_perk2: 'تعديل الموعد مجاناً في أي وقت',
      form_name: 'الاسم الكامل',
      form_name_ph: 'ليلى منصور',
      form_phone: 'رقم الهاتف',
      form_phone_ph: '+971 50 123 4567',
      form_service: 'الخدمة',
      form_doctor: 'الطبيب المفضل',
      form_date: 'اليوم والتاريخ المفضل',
      form_time: 'الساعة المتاحة',
      slot_available: 'متاح',
      slot_booked: 'محجوز',
      slots_loading: 'جاري فحص المواعيد المتاحة...',
      hours_sat_thu: '9:00 صباحاً – 9:00 مساءً',
      hours_fri: '2:00 ظهراً – 8:00 مساءً',
      day_names: ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'],
      form_submit: 'احجز موعداً',
      form_submitting: 'جاري تأكيد الحجز...',
      opt_whitening: 'تبييض الأسنان',
      opt_implants: 'زراعة الأسنان',
      opt_aligners: 'التقويم الشفاف',
      opt_rootcanal: 'علاج الجذور',
      opt_cleaning: 'تنظيف الأسنان',
      opt_kids: 'أسنان الأطفال',
      err_name: 'يرجى إدخال الاسم الكامل (حرفين على الأقل).',
      err_phone: 'يرجى إدخال رقم هاتف صحيح (7 أرقام على الأقل).',
      err_service: 'يرجى اختيار الخدمة المطلوبة.',
      err_date_required: 'يرجى اختيار التاريخ المفضل للموعد.',
      err_date_past: 'يرجى اختيار تاريخ اليوم أو تاريخ قادم.',
      err_time_required: 'يرجى اختيار الساعة المناسبة للموعد.',
      err_slot_conflict: 'توجد حالة محجوزة مسبقاً مع {doctor} يوم {day} ({date}) الساعة {time}. يرجى اختيار ساعة أو يوم آخر.',
      err_server_generic: 'تعذر حفظ الحجز حالياً. يرجى المحاولة مرة أخرى.',
      form_success_title: 'تم تأكيد الحجز بنجاح!',
      form_success_detail: 'شكراً لك يا {name}. تم تأكيد موعد #{id} لخدمة {service} مع {doctor} يوم {day} {date} الساعة {time}.',
      form_doctor_notified: 'تم إرسال إشعار فوري للدكتور بكل بيانات موعدك وحفظه في قاعدة البيانات.',
      view_doctor_portal: 'بوابة الدكتور',
      form_another: 'حجز موعد آخر',

      footer_tag: 'رعاية أسنان حديثة في مساحة هادئة ومريحة.',
      footer_hours_title: 'ساعات العمل',
      footer_hours_1: 'السبت – الخميس: 9:00 صباحاً – 9:00 مساءً',
      footer_hours_2: 'الجمعة: 2:00 ظهراً – 8:00 مساءً',
      footer_loc_title: 'الموقع والتواصل',
      footer_loc: 'بوليفارد الوصل، مبنى 4، جناح 202',
      footer_phone_aria: 'الاتصال بالعيادة',
      footer_copy: '© 2026 عيادة Smile لطب الأسنان. جميع الحقوق محفوظة.',
      footer_doctor_portal: 'بوابة إشعارات الدكتور',

      whatsapp_aria: 'تواصل مع عيادة Smile عبر واتساب',
      whatsapp_tooltip: 'واتساب',
      whatsapp_prefill: 'مرحباً عيادة Smile، أود حجز موعد.'
    }
  };

  /* ------------------------------------------------------------------------
     2. STATE & ENVIRONMENT FLAGS
     ------------------------------------------------------------------------ */
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const supportsFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  let currentLang = 'en';
  let activeSlide = 0;
  let lastBookingSummary = null;

  /* Placeholder WhatsApp phone number (replace with your real number without +) */
  const WHATSAPP_NUMBER = '971501234567';

  /* ------------------------------------------------------------------------
     3. HERO WORD-BY-WORD FADE-UP
     Splits by whitespace only so Arabic cursive ligatures never break.
     ------------------------------------------------------------------------ */
  function renderHeroHeadline(lang) {
    const headline = document.getElementById('hero-headline');
    if (!headline) return;

    const phrase = TRANSLATIONS[lang].hero_title;
    const words = phrase.trim().split(/\s+/);
    headline.textContent = '';

    words.forEach((word, index) => {
      const span = document.createElement('span');
      span.className = 'hero-word';
      span.textContent = word;
      if (!prefersReducedMotion) {
        span.style.setProperty('--word-delay', `${index * 95}ms`);
      }
      headline.appendChild(span);

      if (index < words.length - 1) {
        headline.appendChild(document.createTextNode(' '));
      }
    });
  }

  /* ------------------------------------------------------------------------
     4. STICKY NAVBAR SHRINK + MOBILE DRAWER + SCROLL SPY
     ------------------------------------------------------------------------ */
  function initHeader() {
    const header = document.getElementById('site-header');
    const menuBtn = document.getElementById('menu-btn');
    const mobileNav = document.getElementById('mobile-nav');
    const navLinks = document.querySelectorAll('[data-section-link]');
    const sections = ['hero', 'services', 'doctors', 'contact']
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    function updateScrolledState() {
      if (!header) return;
      header.classList.toggle('is-scrolled', window.scrollY > 24);
    }

    window.addEventListener('scroll', updateScrolledState, { passive: true });
    updateScrolledState();

    function setDrawerOpen(open) {
      if (!menuBtn || !mobileNav) return;
      mobileNav.hidden = !open;
      menuBtn.setAttribute('aria-expanded', String(open));
      const dict = TRANSLATIONS[currentLang];
      menuBtn.setAttribute('aria-label', open ? dict.menu_close_aria : dict.menu_open_aria);
    }

    if (menuBtn && mobileNav) {
      menuBtn.addEventListener('click', () => {
        const isOpen = menuBtn.getAttribute('aria-expanded') === 'true';
        setDrawerOpen(!isOpen);
      });

      mobileNav.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => setDrawerOpen(false));
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && menuBtn.getAttribute('aria-expanded') === 'true') {
          setDrawerOpen(false);
          menuBtn.focus();
        }
      });
    }

    if ('IntersectionObserver' in window && sections.length > 0) {
      const spy = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.id;
            navLinks.forEach((link) => {
              link.classList.toggle('is-active', link.getAttribute('data-section-link') === id);
            });
          });
        },
        { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
      );
      sections.forEach((sec) => spy.observe(sec));
    }
  }

  /* ------------------------------------------------------------------------
     5. HERO MOUSE PARALLAX (Desktop Only, 60fps transform-only)
     ------------------------------------------------------------------------ */
  function initHeroParallax() {
    if (prefersReducedMotion || !supportsFinePointer) return;

    const hero = document.getElementById('hero');
    const targets = hero ? hero.querySelectorAll('[data-parallax-depth]') : [];
    if (!hero || targets.length === 0) return;

    let rafId = 0;
    let targetX = 0;
    let targetY = 0;

    function applyParallax() {
      rafId = 0;
      targets.forEach((el) => {
        const depth = Number(el.getAttribute('data-parallax-depth')) || 0;
        el.style.setProperty('--px', `${(targetX * depth).toFixed(2)}px`);
        el.style.setProperty('--py', `${(targetY * depth).toFixed(2)}px`);
      });
    }

    hero.addEventListener('mousemove', (e) => {
      const rect = hero.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      targetX = (e.clientX - rect.left) / rect.width - 0.5;
      targetY = (e.clientY - rect.top) / rect.height - 0.5;
      if (!rafId) rafId = window.requestAnimationFrame(applyParallax);
    });

    hero.addEventListener('mouseleave', () => {
      targetX = 0;
      targetY = 0;
      if (!rafId) rafId = window.requestAnimationFrame(applyParallax);
    });
  }

  /* ------------------------------------------------------------------------
     6. SCROLL REVEALS & STATS COUNT-UP (IntersectionObserver)
     ------------------------------------------------------------------------ */
  function initScrollReveals() {
    const revealEls = document.querySelectorAll('.reveal');
    if (revealEls.length === 0) return;

    revealEls.forEach((el) => {
      const delay = el.getAttribute('data-reveal-delay');
      if (delay) {
        el.style.setProperty('--reveal-delay', `${delay}ms`);
      }
    });

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          el.classList.add('is-visible');
          const delayMs = Number(el.getAttribute('data-reveal-delay')) || 0;
          window.setTimeout(() => {
            el.style.removeProperty('--reveal-delay');
          }, delayMs + 650);
          obs.unobserve(el);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -36px 0px' }
    );

    revealEls.forEach((el) => observer.observe(el));
  }

  function initStatsCounter() {
    const statsSection = document.getElementById('stats');
    const counters = document.querySelectorAll('[data-count-target]');
    if (!statsSection || counters.length === 0) return;

    function formatStat(value, suffix) {
      return `${Math.round(value).toLocaleString('en-US')}${suffix}`;
    }

    function runCountUp() {
      if (prefersReducedMotion) {
        counters.forEach((el) => {
          const target = Number(el.getAttribute('data-count-target')) || 0;
          const suffix = el.getAttribute('data-count-suffix') || '';
          el.textContent = formatStat(target, suffix);
        });
        return;
      }

      const duration = 1500;
      const startTime = performance.now();

      function tick(now) {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);

        counters.forEach((el) => {
          const target = Number(el.getAttribute('data-count-target')) || 0;
          const suffix = el.getAttribute('data-count-suffix') || '';
          el.textContent = formatStat(target * eased, suffix);
        });

        if (progress < 1) {
          window.requestAnimationFrame(tick);
        }
      }

      window.requestAnimationFrame(tick);
    }

    if (!('IntersectionObserver' in window)) {
      runCountUp();
      return;
    }

    const statsObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          runCountUp();
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.3 }
    );

    statsObserver.observe(statsSection);
  }

  /* ------------------------------------------------------------------------
     7. BEFORE / AFTER DRAGGABLE COMPARISON SLIDER (Mouse, Touch & Keyboard)
     ------------------------------------------------------------------------ */
  function initBeforeAfterSlider() {
    const container = document.getElementById('ba-container');
    const range = document.getElementById('ba-range');
    if (!container || !range) return;

    function setPosition(percent) {
      const clamped = Math.min(92, Math.max(8, percent));
      container.style.setProperty('--ba-pos', `${clamped}%`);
      range.value = String(Math.round(clamped));
    }

    function updateFromClientX(clientX) {
      const rect = container.getBoundingClientRect();
      if (!rect.width) return;
      const pct = ((clientX - rect.left) / rect.width) * 100;
      setPosition(pct);
    }

    range.addEventListener('input', () => {
      setPosition(Number(range.value));
    });

    let isDragging = false;

    range.addEventListener('pointerdown', (e) => {
      isDragging = true;
      container.classList.add('is-dragging');
      updateFromClientX(e.clientX);
      if (range.setPointerCapture) {
        try {
          range.setPointerCapture(e.pointerId);
        } catch (_) {
          /* Ignore capture errors on synthetic pointers */
        }
      }
    });

    range.addEventListener('pointermove', (e) => {
      if (!isDragging) return;
      updateFromClientX(e.clientX);
    });

    function endDrag() {
      if (!isDragging) return;
      isDragging = false;
      container.classList.remove('is-dragging');
    }

    range.addEventListener('pointerup', endDrag);
    range.addEventListener('pointercancel', endDrag);
    setPosition(50);
  }

  /* ------------------------------------------------------------------------
     8. DOCTORS TAP/HOVER REVEAL & BOOKING PREFILL
     ------------------------------------------------------------------------ */
  function initDoctorsAndServiceShortcut() {
    const doctorCards = document.querySelectorAll('.doctor-card');
    doctorCards.forEach((card) => {
      const toggleBtn = card.querySelector('.doctor-toggle-btn');

      function setExpanded(open) {
        card.classList.toggle('is-open', open);
        if (toggleBtn) {
          toggleBtn.setAttribute('aria-expanded', String(open));
        }
      }

      if (toggleBtn) {
        toggleBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          setExpanded(!card.classList.contains('is-open'));
        });
      }

      card.addEventListener('click', (e) => {
        if (e.target.closest('a, button')) return;
        if (!supportsFinePointer) {
          setExpanded(!card.classList.contains('is-open'));
        }
      });
    });

    const serviceSelect = document.getElementById('booking-service');
    const doctorSelect = document.getElementById('booking-doctor');
    const bookingSection = document.getElementById('booking');

    function preselectServiceAndScroll(serviceKey, doctorKey) {
      if (!serviceSelect || !serviceKey) return;
      serviceSelect.value = serviceKey;
      serviceSelect.dispatchEvent(new Event('change', { bubbles: true }));
      if (doctorSelect && doctorKey) {
        doctorSelect.value = doctorKey;
        doctorSelect.dispatchEvent(new Event('change', { bubbles: true }));
      }
      if (bookingSection) {
        bookingSection.scrollIntoView({
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
          block: 'start'
        });
      }
      serviceSelect.focus({ preventScroll: true });
    }

    document.querySelectorAll('[data-book-service]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        preselectServiceAndScroll(
          btn.getAttribute('data-book-service'),
          btn.getAttribute('data-book-doctor')
        );
      });
    });

    document.querySelectorAll('[data-service-key]').forEach((card) => {
      card.addEventListener('click', () => {
        const selection = window.getSelection ? window.getSelection().toString() : '';
        if (selection) return;
        preselectServiceAndScroll(card.getAttribute('data-service-key'));
      });
    });
  }

  /* ------------------------------------------------------------------------
     9. TESTIMONIALS CAROUSEL (Autoplay, Swipe, Dots, Keyboard Controls)
     ------------------------------------------------------------------------ */
  function renderTestimonial(animate) {
    const stage = document.getElementById('testimonial-stage');
    const quoteEl = document.getElementById('testimonial-quote');
    const authorEl = document.getElementById('testimonial-author');
    const serviceEl = document.getElementById('testimonial-service');
    const dotsWrap = document.getElementById('testimonial-dots');
    if (!stage || !quoteEl || !authorEl || !serviceEl || !dotsWrap) return;

    const list = TRANSLATIONS[currentLang].testimonials;
    const item = list[activeSlide % list.length];

    function applyContent() {
      quoteEl.textContent = item.quote;
      authorEl.textContent = item.author;
      serviceEl.textContent = item.service;

      const dots = dotsWrap.querySelectorAll('.carousel-dot');
      dots.forEach((dot, idx) => {
        const active = idx === activeSlide;
        dot.classList.toggle('is-active', active);
        dot.setAttribute('aria-selected', String(active));
      });
    }

    if (animate && !prefersReducedMotion) {
      stage.classList.add('is-fading');
      window.setTimeout(() => {
        applyContent();
        stage.classList.remove('is-fading');
      }, 170);
    } else {
      applyContent();
    }
  }

  function initTestimonialsCarousel() {
    const card = document.getElementById('testimonial-card');
    const prevBtn = document.getElementById('prev-testimonial');
    const nextBtn = document.getElementById('next-testimonial');
    const dots = document.querySelectorAll('#testimonial-dots .carousel-dot');
    if (!card) return;

    const total = TRANSLATIONS.en.testimonials.length;
    let autoplayTimer = 0;

    function goTo(index) {
      activeSlide = (index + total) % total;
      renderTestimonial(true);
    }

    function stopAutoplay() {
      if (autoplayTimer) {
        window.clearInterval(autoplayTimer);
        autoplayTimer = 0;
      }
    }

    function startAutoplay() {
      if (prefersReducedMotion) return;
      stopAutoplay();
      autoplayTimer = window.setInterval(() => {
        goTo(activeSlide + 1);
      }, 5000);
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        goTo(activeSlide - 1);
        startAutoplay();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        goTo(activeSlide + 1);
        startAutoplay();
      });
    }

    dots.forEach((dot) => {
      dot.addEventListener('click', () => {
        const slideIndex = Number(dot.getAttribute('data-slide')) || 0;
        goTo(slideIndex);
        startAutoplay();
      });
    });

    /* Touch & pointer swipe support */
    let swipeStartX = 0;
    let swipeStartY = 0;
    let swiping = false;

    card.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button')) return;
      swipeStartX = e.clientX;
      swipeStartY = e.clientY;
      swiping = true;
      stopAutoplay();
    });

    card.addEventListener('pointerup', (e) => {
      if (!swiping) return;
      swiping = false;
      const dx = e.clientX - swipeStartX;
      const dy = e.clientY - swipeStartY;

      if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy)) {
        const isRtl = document.documentElement.dir === 'rtl';
        const forward = isRtl ? dx > 0 : dx < 0;
        goTo(activeSlide + (forward ? 1 : -1));
      }
      startAutoplay();
    });

    card.addEventListener('pointercancel', () => {
      swiping = false;
      startAutoplay();
    });

    card.addEventListener('mouseenter', stopAutoplay);
    card.addEventListener('mouseleave', startAutoplay);
    card.addEventListener('focusin', stopAutoplay);
    card.addEventListener('focusout', startAutoplay);

    renderTestimonial(false);
    startAutoplay();
  }

  /* ------------------------------------------------------------------------
     10. APPOINTMENT FORM VALIDATION, LIVE SLOTS, CONFLICT CHECK & DB SAVE
     ------------------------------------------------------------------------ */
  const SERVICE_DEFAULT_DOCTOR = {
    Whitening: 'sarah',
    Implants: 'sarah',
    Aligners: 'omar',
    'Root Canal': 'sarah',
    Cleaning: 'leila',
    'Kids Dentistry': 'leila'
  };

  const SAT_THU_SLOTS = [
    '09:00 AM',
    '10:30 AM',
    '12:00 PM',
    '02:00 PM',
    '03:30 PM',
    '05:00 PM',
    '06:30 PM',
    '08:00 PM'
  ];

  const FRIDAY_SLOTS = [
    '02:00 PM',
    '03:30 PM',
    '05:00 PM',
    '06:30 PM',
    '07:30 PM'
  ];

  const DOCTOR_NAME_KEYS = {
    sarah: 'doc1_name',
    omar: 'doc2_name',
    leila: 'doc3_name'
  };

  let bookingUiControls = null;

  function getTodayIsoDate() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function getScheduleMeta(dateStr) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return null;
    const [y, m, d] = dateStr.split('-').map(Number);
    const utcDate = new Date(Date.UTC(y, m - 1, d));
    const dayIndex = utcDate.getUTCDay();
    const isFriday = dayIndex === 5;
    const dict = TRANSLATIONS[currentLang];
    return {
      dayIndex,
      dayName: dict.day_names[dayIndex],
      hours: isFriday ? dict.hours_fri : dict.hours_sat_thu,
      slots: isFriday ? FRIDAY_SLOTS : SAT_THU_SLOTS
    };
  }

  function getLocalizedDoctorName(doctorKey) {
    const key = DOCTOR_NAME_KEYS[doctorKey] || 'doc1_name';
    return TRANSLATIONS[currentLang][key];
  }

  function renderSuccessDetail() {
    const detailEl = document.getElementById('booking-success-detail');
    if (!detailEl || !lastBookingSummary) return;

    const dict = TRANSLATIONS[currentLang];
    const select = document.getElementById('booking-service');
    let localizedService = lastBookingSummary.serviceKey;

    if (select) {
      const option = Array.from(select.options).find((opt) => opt.value === lastBookingSummary.serviceKey);
      if (option) localizedService = option.textContent;
    }

    const meta = getScheduleMeta(lastBookingSummary.date);
    const localizedDay = meta ? meta.dayName : '';
    const localizedDoctor = getLocalizedDoctorName(lastBookingSummary.doctorKey);

    detailEl.textContent = dict.form_success_detail
      .replace('{name}', lastBookingSummary.name)
      .replace('{id}', String(lastBookingSummary.id || '—'))
      .replace('{service}', localizedService)
      .replace('{doctor}', localizedDoctor)
      .replace('{day}', localizedDay)
      .replace('{date}', lastBookingSummary.date)
      .replace('{time}', lastBookingSummary.time);
  }

  function initBookingForm() {
    const form = document.getElementById('home-booking-form');
    const successBox = document.getElementById('booking-success');
    const resetBtn = document.getElementById('booking-reset-btn');
    const submitBtn = document.getElementById('booking-submit-btn');
    const nameInput = document.getElementById('booking-name');
    const phoneInput = document.getElementById('booking-phone');
    const serviceInput = document.getElementById('booking-service');
    const doctorInput = document.getElementById('booking-doctor');
    const dateInput = document.getElementById('booking-date');
    const dayBadge = document.getElementById('booking-day-badge');
    const slotsWrap = document.getElementById('booking-slots');
    const timeErrorEl = document.getElementById('error-time');
    const serverErrorEl = document.getElementById('booking-server-error');
    if (
      !form || !successBox || !nameInput || !phoneInput ||
      !serviceInput || !doctorInput || !dateInput || !slotsWrap
    ) {
      return;
    }

    const todayStr = getTodayIsoDate();
    dateInput.min = todayStr;
    if (!dateInput.value) {
      dateInput.value = todayStr;
    }

    let selectedTime = '';
    let currentSlots = [];
    let activeConflict = null;
    let doctorManuallyChosen = false;

    const errorEls = {
      name: document.getElementById('error-name'),
      phone: document.getElementById('error-phone'),
      service: document.getElementById('error-service'),
      date: document.getElementById('error-date')
    };

    const inputs = { name: nameInput, phone: phoneInput, service: serviceInput, date: dateInput };

    function setFieldError(field, errorKey) {
      const input = inputs[field];
      const errEl = errorEls[field];
      if (!input || !errEl) return;

      if (errorKey) {
        input.setAttribute('aria-invalid', 'true');
        errEl.setAttribute('data-active-error', errorKey);
        errEl.textContent = TRANSLATIONS[currentLang][errorKey];
        errEl.hidden = false;
      } else {
        input.removeAttribute('aria-invalid');
        errEl.removeAttribute('data-active-error');
        errEl.textContent = '';
        errEl.hidden = true;
      }
    }

    function setTimeError(mode, conflictTime) {
      if (!timeErrorEl) return;
      if (!mode) {
        activeConflict = null;
        timeErrorEl.removeAttribute('data-active-error');
        timeErrorEl.textContent = '';
        timeErrorEl.hidden = true;
        return;
      }

      const dict = TRANSLATIONS[currentLang];
      if (mode === 'conflict') {
        activeConflict = {
          time: conflictTime,
          date: dateInput.value,
          doctorKey: doctorInput.value
        };
        const meta = getScheduleMeta(dateInput.value);
        timeErrorEl.removeAttribute('data-active-error');
        timeErrorEl.textContent = dict.err_slot_conflict
          .replace('{doctor}', getLocalizedDoctorName(doctorInput.value))
          .replace('{day}', meta ? meta.dayName : '')
          .replace('{date}', dateInput.value)
          .replace('{time}', conflictTime);
        timeErrorEl.hidden = false;
      } else {
        activeConflict = null;
        timeErrorEl.setAttribute('data-active-error', mode);
        timeErrorEl.textContent = dict[mode];
        timeErrorEl.hidden = false;
      }
    }

    function setServerError(errorKey, customMessage) {
      if (!serverErrorEl) return;
      if (!errorKey && !customMessage) {
        serverErrorEl.removeAttribute('data-active-error');
        serverErrorEl.textContent = '';
        serverErrorEl.hidden = true;
        return;
      }
      if (errorKey) {
        serverErrorEl.setAttribute('data-active-error', errorKey);
        serverErrorEl.textContent = TRANSLATIONS[currentLang][errorKey];
      } else {
        serverErrorEl.removeAttribute('data-active-error');
        serverErrorEl.textContent = customMessage;
      }
      serverErrorEl.hidden = false;
    }

    function updateDayBadge() {
      if (!dayBadge) return;
      const meta = getScheduleMeta(dateInput.value);
      if (!meta) {
        dayBadge.textContent = '';
        return;
      }
      dayBadge.textContent = `${meta.dayName} · ${meta.hours}`;
    }

    function renderSlots() {
      const dict = TRANSLATIONS[currentLang];
      slotsWrap.textContent = '';

      if (currentSlots.length === 0) {
        const msg = document.createElement('div');
        msg.className = 'slots-loading';
        msg.textContent = dict.slots_loading;
        slotsWrap.appendChild(msg);
        return;
      }

      currentSlots.forEach((slot) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'slot-btn';
        btn.setAttribute('role', 'radio');
        btn.setAttribute('data-slot-time', slot.time);

        const isSelected = slot.available && selectedTime === slot.time;
        btn.setAttribute('aria-checked', String(isSelected));
        if (!slot.available) {
          btn.classList.add('is-booked');
        } else if (isSelected) {
          btn.classList.add('is-selected');
        }

        const timeSpan = document.createElement('span');
        timeSpan.textContent = slot.time;
        const statusSpan = document.createElement('span');
        statusSpan.className = 'slot-status';
        statusSpan.textContent = slot.available ? dict.slot_available : dict.slot_booked;

        btn.appendChild(timeSpan);
        btn.appendChild(statusSpan);

        btn.addEventListener('click', () => {
          setServerError('');
          if (!slot.available) {
            setTimeError('conflict', slot.time);
            return;
          }
          selectedTime = slot.time;
          setTimeError('');
          renderSlots();
        });

        slotsWrap.appendChild(btn);
      });
    }

    async function loadAvailability() {
      updateDayBadge();
      const dateStr = dateInput.value;
      const doctorKey = doctorInput.value;
      const meta = getScheduleMeta(dateStr);

      if (!meta) {
        currentSlots = [];
        selectedTime = '';
        renderSlots();
        return;
      }

      if (window.location.protocol === 'file:') {
        currentSlots = meta.slots.map((time) => ({ time, available: true }));
        if (!currentSlots.some((s) => s.available && s.time === selectedTime)) {
          const firstOpen = currentSlots.find((s) => s.available);
          selectedTime = firstOpen ? firstOpen.time : '';
        }
        renderSlots();
        return;
      }

      currentSlots = [];
      renderSlots();

      try {
        const res = await fetch(
          `/api/availability?date=${encodeURIComponent(dateStr)}&doctor=${encodeURIComponent(doctorKey)}`,
          { cache: 'no-store' }
        );
        if (!res.ok) throw new Error('Availability request failed');
        const data = await res.json();
        currentSlots = Array.isArray(data.slots)
          ? data.slots
          : meta.slots.map((time) => ({ time, available: true }));
      } catch (_) {
        currentSlots = meta.slots.map((time) => ({ time, available: true }));
      }

      if (!currentSlots.some((s) => s.available && s.time === selectedTime)) {
        const firstOpen = currentSlots.find((s) => s.available);
        selectedTime = firstOpen ? firstOpen.time : '';
      }
      renderSlots();
    }

    function validateField(field) {
      const val = inputs[field].value.trim();

      if (field === 'name') {
        if (val.length < 2) {
          setFieldError('name', 'err_name');
          return false;
        }
      } else if (field === 'phone') {
        const digitsOnly = val.replace(/\D/g, '');
        if (!/^[+\d\s\-()]{7,20}$/.test(val) || digitsOnly.length < 7) {
          setFieldError('phone', 'err_phone');
          return false;
        }
      } else if (field === 'service') {
        if (!val) {
          setFieldError('service', 'err_service');
          return false;
        }
      } else if (field === 'date') {
        if (!val) {
          setFieldError('date', 'err_date_required');
          return false;
        }
        if (val < getTodayIsoDate()) {
          setFieldError('date', 'err_date_past');
          return false;
        }
      }

      setFieldError(field, '');
      return true;
    }

    Object.keys(inputs).forEach((field) => {
      const eventName = field === 'service' || field === 'date' ? 'change' : 'input';
      inputs[field].addEventListener(eventName, () => {
        setServerError('');
        if (inputs[field].getAttribute('aria-invalid') === 'true') {
          validateField(field);
        }
      });
    });

    serviceInput.addEventListener('change', () => {
      if (!doctorManuallyChosen && SERVICE_DEFAULT_DOCTOR[serviceInput.value]) {
        doctorInput.value = SERVICE_DEFAULT_DOCTOR[serviceInput.value];
        setTimeError('');
        loadAvailability();
      }
    });

    doctorInput.addEventListener('change', (e) => {
      if (e.isTrusted) doctorManuallyChosen = true;
      setTimeError('');
      setServerError('');
      loadAvailability();
    });

    dateInput.addEventListener('change', () => {
      setTimeError('');
      setServerError('');
      loadAvailability();
    });

    bookingUiControls = {
      refreshLocale: () => {
        updateDayBadge();
        renderSlots();
        if (activeConflict) {
          setTimeError('conflict', activeConflict.time);
        }
      }
    };

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      setServerError('');

      const fields = ['name', 'phone', 'service', 'date'];
      let firstInvalid = null;

      fields.forEach((field) => {
        const valid = validateField(field);
        if (!valid && !firstInvalid) {
          firstInvalid = inputs[field];
        }
      });

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      if (!selectedTime) {
        setTimeError('err_time_required');
        return;
      }

      const chosenSlot = currentSlots.find((s) => s.time === selectedTime);
      if (chosenSlot && !chosenSlot.available) {
        setTimeError('conflict', selectedTime);
        return;
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = TRANSLATIONS[currentLang].form_submitting;
      }

      try {
        if (window.location.protocol === 'file:') {
          lastBookingSummary = {
            id: 'LOCAL',
            name: nameInput.value.trim(),
            serviceKey: serviceInput.value,
            doctorKey: doctorInput.value,
            date: dateInput.value,
            time: selectedTime
          };
          renderSuccessDetail();
          form.hidden = true;
          successBox.hidden = false;
          return;
        }

        const res = await fetch('/api/bookings', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            patientName: nameInput.value.trim(),
            patientPhone: phoneInput.value.trim(),
            serviceKey: serviceInput.value,
            doctorKey: doctorInput.value,
            appointmentDate: dateInput.value,
            appointmentTime: selectedTime
          })
        });

        const data = await res.json().catch(() => ({}));

        if (res.status === 409 || data.errorCode === 'SLOT_TAKEN') {
          const conflictTime = selectedTime;
          await loadAvailability();
          setTimeError('conflict', conflictTime);
          return;
        }

        if (!res.ok) {
          const msg = currentLang === 'ar' ? data.messageAr : data.messageEn;
          setServerError(msg ? '' : 'err_server_generic', msg || '');
          return;
        }

        lastBookingSummary = {
          id: data.booking ? data.booking.id : '1',
          name: nameInput.value.trim(),
          serviceKey: serviceInput.value,
          doctorKey: doctorInput.value,
          date: dateInput.value,
          time: selectedTime
        };

        renderSuccessDetail();
        form.hidden = true;
        successBox.hidden = false;
        await loadAvailability();
      } catch (_) {
        setServerError('err_server_generic');
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = TRANSLATIONS[currentLang].form_submit;
        }
      }
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        form.reset();
        const freshToday = getTodayIsoDate();
        dateInput.min = freshToday;
        dateInput.value = freshToday;
        doctorManuallyChosen = false;
        doctorInput.value = SERVICE_DEFAULT_DOCTOR[serviceInput.value] || 'sarah';
        Object.keys(inputs).forEach((field) => setFieldError(field, ''));
        setTimeError('');
        setServerError('');
        lastBookingSummary = null;
        successBox.hidden = true;
        form.hidden = false;
        loadAvailability();
        nameInput.focus();
      });
    }

    loadAvailability();
  }

  /* ------------------------------------------------------------------------
     11. BILINGUAL LANGUAGE & RTL/LTR SWITCHER
     ------------------------------------------------------------------------ */
  function applyLanguage(lang) {
    currentLang = lang === 'ar' ? 'ar' : 'en';
    const isAr = currentLang === 'ar';
    const dict = TRANSLATIONS[currentLang];

    document.documentElement.setAttribute('lang', currentLang);
    document.documentElement.setAttribute('dir', isAr ? 'rtl' : 'ltr');
    document.title = dict.page_title;

    const langLabel = document.getElementById('lang-label');
    if (langLabel) langLabel.textContent = dict.lang_button_label;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (dict[key] !== undefined) {
        el.setAttribute('placeholder', dict[key]);
      }
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      if (dict[key] !== undefined) {
        el.setAttribute('aria-label', dict[key]);
      }
    });

    /* Sync hamburger menu aria-label based on current drawer state */
    const menuBtn = document.getElementById('menu-btn');
    if (menuBtn) {
      const open = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-label', open ? dict.menu_close_aria : dict.menu_open_aria);
    }

    /* Update WhatsApp prefill link text */
    const waFloat = document.getElementById('whatsapp-float');
    if (waFloat) {
      waFloat.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(dict.whatsapp_prefill)}`;
    }

    /* Update active validation errors & booking summary if currently displayed */
    document.querySelectorAll('[data-active-error]').forEach((el) => {
      const errKey = el.getAttribute('data-active-error');
      if (errKey && dict[errKey]) el.textContent = dict[errKey];
    });
    renderSuccessDetail();
    if (bookingUiControls) bookingUiControls.refreshLocale();

    renderHeroHeadline(currentLang);
    renderTestimonial(false);
  }

  function initLanguageToggle() {
    const toggleBtn = document.getElementById('lang-toggle');
    if (!toggleBtn) return;

    toggleBtn.addEventListener('click', () => {
      applyLanguage(currentLang === 'en' ? 'ar' : 'en');
    });
  }

  /* ------------------------------------------------------------------------
     12. BOOTSTRAP ON DOM READY
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    renderHeroHeadline(currentLang);
    initHeader();
    initHeroParallax();
    initScrollReveals();
    initStatsCounter();
    initBeforeAfterSlider();
    initDoctorsAndServiceShortcut();
    initTestimonialsCarousel();
    initBookingForm();
    initLanguageToggle();
  });
})();
