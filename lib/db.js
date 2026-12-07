import { neon } from '@neondatabase/serverless';

let schemaReadyPromise = null;

/**
 * Returns a Neon serverless SQL client configured from DATABASE_URL.
 */
export function getSql() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error('DATABASE_URL environment variable is not configured.');
  }
  return neon(connectionString);
}

/**
 * Ensures the clinic appointment and doctor notification tables exist.
 * Caches completion per warm serverless instance.
 */
export async function ensureSchema(sql) {
  if (!schemaReadyPromise) {
    schemaReadyPromise = (async () => {
      await sql`
        CREATE TABLE IF NOT EXISTS appointments (
          id SERIAL PRIMARY KEY,
          patient_name TEXT NOT NULL,
          patient_phone TEXT NOT NULL,
          service_key TEXT NOT NULL,
          doctor_key TEXT NOT NULL,
          appointment_date DATE NOT NULL,
          appointment_time TEXT NOT NULL,
          status TEXT NOT NULL DEFAULT 'confirmed',
          notes TEXT NOT NULL DEFAULT '',
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `;

      await sql`
        CREATE UNIQUE INDEX IF NOT EXISTS unique_active_doctor_slot
          ON appointments (doctor_key, appointment_date, appointment_time)
          WHERE status <> 'cancelled'
      `;

      await sql`
        CREATE INDEX IF NOT EXISTS idx_appointments_date_doctor
          ON appointments (appointment_date, doctor_key)
      `;

      await sql`
        CREATE TABLE IF NOT EXISTS doctor_notifications (
          id SERIAL PRIMARY KEY,
          appointment_id INTEGER NOT NULL REFERENCES appointments(id) ON DELETE CASCADE,
          doctor_key TEXT NOT NULL,
          patient_name TEXT NOT NULL,
          patient_phone TEXT NOT NULL,
          service_key TEXT NOT NULL,
          appointment_date DATE NOT NULL,
          appointment_time TEXT NOT NULL,
          message_en TEXT NOT NULL,
          message_ar TEXT NOT NULL,
          is_read BOOLEAN NOT NULL DEFAULT FALSE,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `;

      await sql`
        CREATE INDEX IF NOT EXISTS idx_doctor_notifications_feed
          ON doctor_notifications (is_read, created_at DESC)
      `;
    })().catch((error) => {
      schemaReadyPromise = null;
      throw error;
    });
  }

  return schemaReadyPromise;
}
