import { metric } from '@vercel/functions';
import { getSql, ensureSchema } from '../lib/db.js';
import {
  DOCTORS,
  SERVICES,
  getScheduleForDate,
  isDateInPast,
  normalizeDateValue
} from '../lib/clinic-config.js';

/**
 * POST /api/bookings
 * Validates patient booking, rejects conflicting active slots (409),
 * stores the appointment in Neon Postgres, and emits an immediate doctor notification record.
 */
export async function POST(request) {
  const startedAt = performance.now();

  try {
    let body;
    try {
      body = await request.json();
    } catch {
      return Response.json(
        {
          errorCode: 'INVALID_JSON',
          messageEn: 'Invalid request payload.',
          messageAr: 'بيانات الطلب غير صالحة.'
        },
        { status: 400 }
      );
    }

    const patientName = String(body?.patientName || '').trim();
    const patientPhone = String(body?.patientPhone || '').trim();
    const serviceKey = String(body?.serviceKey || '').trim();
    const doctorKeyInput = String(body?.doctorKey || '').trim();
    const appointmentDate = String(body?.appointmentDate || '').trim();
    const appointmentTime = String(body?.appointmentTime || '').trim();
    const notes = String(body?.notes || '').trim().slice(0, 400);

    if (patientName.length < 2 || patientName.length > 120) {
      return Response.json(
        {
          errorCode: 'INVALID_NAME',
          field: 'name',
          messageEn: 'Please enter your full name (at least 2 characters).',
          messageAr: 'يرجى إدخال الاسم الكامل (حرفين على الأقل).'
        },
        { status: 400 }
      );
    }

    const phoneDigits = patientPhone.replace(/\D/g, '');
    if (!/^[+\d\s\-()]{7,20}$/.test(patientPhone) || phoneDigits.length < 7) {
      return Response.json(
        {
          errorCode: 'INVALID_PHONE',
          field: 'phone',
          messageEn: 'Please enter a valid phone number (at least 7 digits).',
          messageAr: 'يرجى إدخال رقم هاتف صحيح (7 أرقام على الأقل).'
        },
        { status: 400 }
      );
    }

    const serviceInfo = SERVICES[serviceKey];
    if (!serviceInfo) {
      return Response.json(
        {
          errorCode: 'INVALID_SERVICE',
          field: 'service',
          messageEn: 'Please select a valid dental service.',
          messageAr: 'يرجى اختيار خدمة صحيحة.'
        },
        { status: 400 }
      );
    }

    const doctorKey = DOCTORS[doctorKeyInput] ? doctorKeyInput : serviceInfo.defaultDoctor;
    const doctorInfo = DOCTORS[doctorKey];

    const schedule = getScheduleForDate(appointmentDate);
    if (!schedule) {
      return Response.json(
        {
          errorCode: 'INVALID_DATE',
          field: 'date',
          messageEn: 'Please select a valid appointment date.',
          messageAr: 'يرجى اختيار تاريخ صحيح للموعد.'
        },
        { status: 400 }
      );
    }

    if (isDateInPast(schedule.date)) {
      return Response.json(
        {
          errorCode: 'PAST_DATE',
          field: 'date',
          messageEn: 'Please choose today or an upcoming date.',
          messageAr: 'يرجى اختيار تاريخ اليوم أو تاريخ قادم.'
        },
        { status: 400 }
      );
    }

    if (!schedule.slots.includes(appointmentTime)) {
      return Response.json(
        {
          errorCode: 'INVALID_TIME',
          field: 'time',
          messageEn: 'Please choose an available clinic time slot.',
          messageAr: 'يرجى اختيار ساعة متاحة من أوقات العيادة.'
        },
        { status: 400 }
      );
    }

    const sql = getSql();
    await ensureSchema(sql);

    // Check active conflict first for clear UX, then enforce atomically with DB unique index.
    const existing = await sql`
      SELECT id
      FROM appointments
      WHERE doctor_key = ${doctorKey}
        AND appointment_date = ${schedule.date}
        AND appointment_time = ${appointmentTime}
        AND status <> 'cancelled'
      LIMIT 1
    `;

    if (existing.length > 0) {
      metric('clinic.appointments.created', 1, { outcome: 'conflict', service: serviceKey });
      return Response.json(
        {
          errorCode: 'SLOT_TAKEN',
          field: 'time',
          messageEn: `Another patient is already booked with ${doctorInfo.en} on ${schedule.dayNameEn} (${schedule.date}) at ${appointmentTime}. Please choose another time.`,
          messageAr: `توجد حالة محجوزة مسبقاً مع ${doctorInfo.ar} يوم ${schedule.dayNameAr} (${schedule.date}) الساعة ${appointmentTime}. يرجى اختيار وقت آخر.`
        },
        { status: 409 }
      );
    }

    let createdBooking;
    try {
      const inserted = await sql`
        INSERT INTO appointments (
          patient_name,
          patient_phone,
          service_key,
          doctor_key,
          appointment_date,
          appointment_time,
          status,
          notes
        )
        VALUES (
          ${patientName},
          ${patientPhone},
          ${serviceKey},
          ${doctorKey},
          ${schedule.date},
          ${appointmentTime},
          'confirmed',
          ${notes}
        )
        RETURNING id, patient_name, patient_phone, service_key, doctor_key, appointment_date, appointment_time, status, created_at
      `;
      createdBooking = inserted[0];
    } catch (dbErr) {
      if (dbErr && dbErr.code === '23505') {
        metric('clinic.appointments.created', 1, { outcome: 'conflict', service: serviceKey });
        return Response.json(
          {
            errorCode: 'SLOT_TAKEN',
            field: 'time',
            messageEn: `Another patient is already booked with ${doctorInfo.en} on ${schedule.dayNameEn} (${schedule.date}) at ${appointmentTime}. Please choose another time.`,
            messageAr: `توجد حالة محجوزة مسبقاً مع ${doctorInfo.ar} يوم ${schedule.dayNameAr} (${schedule.date}) الساعة ${appointmentTime}. يرجى اختيار وقت آخر.`
          },
          { status: 409 }
        );
      }
      throw dbErr;
    }

    const messageEn = `New booking: ${patientName} (${patientPhone}) booked ${serviceInfo.en} with ${doctorInfo.en} on ${schedule.dayNameEn}, ${schedule.date} at ${appointmentTime}.`;
    const messageAr = `حجز جديد: ${patientName} (${patientPhone}) حجز ${serviceInfo.ar} مع ${doctorInfo.ar} يوم ${schedule.dayNameAr} ${schedule.date} الساعة ${appointmentTime}.`;

    const notifRows = await sql`
      INSERT INTO doctor_notifications (
        appointment_id,
        doctor_key,
        patient_name,
        patient_phone,
        service_key,
        appointment_date,
        appointment_time,
        message_en,
        message_ar
      )
      VALUES (
        ${createdBooking.id},
        ${doctorKey},
        ${patientName},
        ${patientPhone},
        ${serviceKey},
        ${schedule.date},
        ${appointmentTime},
        ${messageEn},
        ${messageAr}
      )
      RETURNING id, appointment_id, doctor_key, message_en, message_ar, is_read, created_at
    `;

    metric('clinic.appointments.created', 1, { outcome: 'success', service: serviceKey });

    return Response.json(
      {
        ok: true,
        booking: {
          id: createdBooking.id,
          patientName: createdBooking.patient_name,
          patientPhone: createdBooking.patient_phone,
          serviceKey: createdBooking.service_key,
          doctorKey: createdBooking.doctor_key,
          appointmentDate: normalizeDateValue(createdBooking.appointment_date),
          dayNameEn: schedule.dayNameEn,
          dayNameAr: schedule.dayNameAr,
          appointmentTime: createdBooking.appointment_time,
          status: createdBooking.status,
          createdAt: createdBooking.created_at
        },
        notification: notifRows[0]
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Booking creation failed:', error);
    metric('clinic.appointments.created', 1, { outcome: 'error' });
    return Response.json(
      {
        errorCode: 'SERVER_ERROR',
        messageEn: 'Could not save your booking right now. Please try again.',
        messageAr: 'تعذر حفظ الحجز حالياً. يرجى المحاولة مرة أخرى.'
      },
      { status: 500 }
    );
  } finally {
    metric('clinic.appointments.duration_ms', performance.now() - startedAt);
  }
}

/**
 * PATCH /api/bookings
 * Updates an appointment status ('confirmed', 'completed', 'cancelled') from the /doctor portal.
 */
export async function PATCH(request) {
  const startedAt = performance.now();

  try {
    const body = await request.json();
    const id = Number(body?.id);
    const status = String(body?.status || '').trim();
    const allowedStatuses = new Set(['confirmed', 'completed', 'cancelled']);

    if (!Number.isInteger(id) || id <= 0 || !allowedStatuses.has(status)) {
      return Response.json(
        { errorCode: 'INVALID_INPUT', messageEn: 'Invalid booking update request.' },
        { status: 400 }
      );
    }

    const sql = getSql();
    await ensureSchema(sql);

    const updated = await sql`
      UPDATE appointments
      SET status = ${status}
      WHERE id = ${id}
      RETURNING id, status
    `;

    if (updated.length === 0) {
      return Response.json({ errorCode: 'NOT_FOUND', messageEn: 'Booking not found.' }, { status: 404 });
    }

    await sql`
      UPDATE doctor_notifications
      SET is_read = TRUE
      WHERE appointment_id = ${id}
    `;

    metric('clinic.appointments.updated', 1, { outcome: status });
    return Response.json({ ok: true, booking: updated[0] }, { status: 200 });
  } catch (error) {
    console.error('Booking status update failed:', error);
    metric('clinic.appointments.updated', 1, { outcome: 'error' });
    return Response.json({ errorCode: 'SERVER_ERROR' }, { status: 500 });
  } finally {
    metric('clinic.appointments.duration_ms', performance.now() - startedAt);
  }
}
