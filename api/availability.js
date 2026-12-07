import { metric } from '@vercel/functions';
import { getSql, ensureSchema } from '../lib/db.js';
import { DOCTORS, getScheduleForDate } from '../lib/clinic-config.js';

/**
 * GET /api/availability?date=YYYY-MM-DD&doctor=sarah
 * Returns clinic time slots for the requested date and marks slots already booked in Neon Postgres.
 */
export async function GET(request) {
  const startedAt = performance.now();

  try {
    const { searchParams } = new URL(request.url);
    const dateParam = searchParams.get('date') || '';
    const doctorParam = searchParams.get('doctor') || 'sarah';

    const schedule = getScheduleForDate(dateParam);
    if (!schedule) {
      metric('clinic.availability.checked', 1, { outcome: 'invalid_date' });
      return Response.json(
        {
          errorCode: 'INVALID_DATE',
          messageEn: 'Please provide a valid date (YYYY-MM-DD).',
          messageAr: 'يرجى تحديد تاريخ صحيح.'
        },
        { status: 400 }
      );
    }

    const doctorKey = DOCTORS[doctorParam] ? doctorParam : 'sarah';
    const sql = getSql();
    await ensureSchema(sql);

    const rows = await sql`
      SELECT appointment_time
      FROM appointments
      WHERE doctor_key = ${doctorKey}
        AND appointment_date = ${schedule.date}
        AND status <> 'cancelled'
    `;

    const bookedSet = new Set(rows.map((r) => r.appointment_time));
    const slots = schedule.slots.map((time) => ({
      time,
      available: !bookedSet.has(time)
    }));

    metric('clinic.availability.checked', 1, { outcome: 'success', doctor: doctorKey });
    return Response.json(
      {
        date: schedule.date,
        dayNameEn: schedule.dayNameEn,
        dayNameAr: schedule.dayNameAr,
        doctorKey,
        slots,
        bookedTimes: [...bookedSet]
      },
      {
        status: 200,
        headers: { 'Cache-Control': 'no-store' }
      }
    );
  } catch (error) {
    console.error('Availability lookup failed:', error);
    metric('clinic.availability.checked', 1, { outcome: 'error' });
    return Response.json(
      {
        errorCode: 'SERVER_ERROR',
        messageEn: 'Unable to load available time slots right now.',
        messageAr: 'تعذر تحميل المواعيد المتاحة حالياً.'
      },
      { status: 500 }
    );
  } finally {
    metric('clinic.availability.duration_ms', performance.now() - startedAt);
  }
}
