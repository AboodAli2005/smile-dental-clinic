import { metric } from '@vercel/functions';
import { getSql, ensureSchema } from '../lib/db.js';
import { DOCTORS, getScheduleForDate, normalizeDateValue } from '../lib/clinic-config.js';

/**
 * GET /api/notifications?doctor=all|sarah|omar|leila
 * Returns live doctor notifications and appointments ordered newest-first.
 */
export async function GET(request) {
  const startedAt = performance.now();

  try {
    const { searchParams } = new URL(request.url);
    const doctorFilter = searchParams.get('doctor') || 'all';
    const hasDoctorFilter = Boolean(DOCTORS[doctorFilter]);

    const sql = getSql();
    await ensureSchema(sql);

    const rows = hasDoctorFilter
      ? await sql`
          SELECT
            n.id,
            n.appointment_id,
            n.doctor_key,
            n.patient_name,
            n.patient_phone,
            n.service_key,
            n.appointment_date,
            n.appointment_time,
            n.message_en,
            n.message_ar,
            n.is_read,
            n.created_at,
            a.status AS appointment_status,
            a.notes
          FROM doctor_notifications n
          JOIN appointments a ON a.id = n.appointment_id
          WHERE n.doctor_key = ${doctorFilter}
          ORDER BY n.created_at DESC
          LIMIT 100
        `
      : await sql`
          SELECT
            n.id,
            n.appointment_id,
            n.doctor_key,
            n.patient_name,
            n.patient_phone,
            n.service_key,
            n.appointment_date,
            n.appointment_time,
            n.message_en,
            n.message_ar,
            n.is_read,
            n.created_at,
            a.status AS appointment_status,
            a.notes
          FROM doctor_notifications n
          JOIN appointments a ON a.id = n.appointment_id
          ORDER BY n.created_at DESC
          LIMIT 100
        `;

    const notifications = rows.map((row) => {
      const dateStr = normalizeDateValue(row.appointment_date);
      const schedule = getScheduleForDate(dateStr);
      return {
        id: row.id,
        appointmentId: row.appointment_id,
        doctorKey: row.doctor_key,
        patientName: row.patient_name,
        patientPhone: row.patient_phone,
        serviceKey: row.service_key,
        appointmentDate: dateStr,
        dayNameEn: schedule ? schedule.dayNameEn : '',
        dayNameAr: schedule ? schedule.dayNameAr : '',
        appointmentTime: row.appointment_time,
        messageEn: row.message_en,
        messageAr: row.message_ar,
        isRead: Boolean(row.is_read),
        appointmentStatus: row.appointment_status,
        notes: row.notes || '',
        createdAt: row.created_at
      };
    });

    const unreadCount = notifications.filter((n) => !n.isRead).length;
    const confirmedCount = notifications.filter((n) => n.appointmentStatus === 'confirmed').length;
    const completedCount = notifications.filter((n) => n.appointmentStatus === 'completed').length;

    metric('clinic.notifications.fetched', 1, { outcome: 'success' });

    return Response.json(
      {
        notifications,
        summary: {
          total: notifications.length,
          unreadCount,
          confirmedCount,
          completedCount
        }
      },
      {
        status: 200,
        headers: { 'Cache-Control': 'no-store' }
      }
    );
  } catch (error) {
    console.error('Fetching notifications failed:', error);
    metric('clinic.notifications.fetched', 1, { outcome: 'error' });
    return Response.json(
      {
        errorCode: 'SERVER_ERROR',
        messageEn: 'Failed to load doctor notifications.',
        messageAr: 'تعذر تحميل إشعارات الدكتور.'
      },
      { status: 500 }
    );
  } finally {
    metric('clinic.notifications.duration_ms', performance.now() - startedAt);
  }
}

/**
 * PATCH /api/notifications
 * Marks a single notification or all notifications as read.
 */
export async function PATCH(request) {
  const startedAt = performance.now();

  try {
    const body = await request.json();
    const sql = getSql();
    await ensureSchema(sql);

    if (body?.markAll) {
      const doctorFilter = String(body?.doctor || 'all');
      if (DOCTORS[doctorFilter]) {
        await sql`
          UPDATE doctor_notifications
          SET is_read = TRUE
          WHERE doctor_key = ${doctorFilter} AND is_read = FALSE
        `;
      } else {
        await sql`
          UPDATE doctor_notifications
          SET is_read = TRUE
          WHERE is_read = FALSE
        `;
      }

      metric('clinic.notifications.updated', 1, { outcome: 'mark_all' });
      return Response.json({ ok: true }, { status: 200 });
    }

    const id = Number(body?.id);
    if (!Number.isInteger(id) || id <= 0) {
      return Response.json({ errorCode: 'INVALID_ID' }, { status: 400 });
    }

    await sql`
      UPDATE doctor_notifications
      SET is_read = TRUE
      WHERE id = ${id}
    `;

    metric('clinic.notifications.updated', 1, { outcome: 'mark_one' });
    return Response.json({ ok: true }, { status: 200 });
  } catch (error) {
    console.error('Updating notification failed:', error);
    metric('clinic.notifications.updated', 1, { outcome: 'error' });
    return Response.json({ errorCode: 'SERVER_ERROR' }, { status: 500 });
  } finally {
    metric('clinic.notifications.duration_ms', performance.now() - startedAt);
  }
}
