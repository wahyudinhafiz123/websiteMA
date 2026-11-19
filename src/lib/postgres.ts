import { Pool } from "pg";
import type { DatabaseSchema } from "./db";

let pool: Pool | null = null;

export function getPostgresPool(): Pool | null {
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    return null;
  }
  if (!pool) {
    pool = new Pool({
      connectionString: databaseUrl,
      max: 10,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 5000,
    });
    pool.on("error", (err) => {
      console.error("[PostgreSQL] Unexpected pool error:", err.message);
    });
  }
  return pool;
}

export async function isPostgresConnected(): Promise<boolean> {
  const p = getPostgresPool();
  if (!p) return false;
  try {
    const client = await p.connect();
    client.release();
    return true;
  } catch (err: any) {
    console.warn("[PostgreSQL] Connection check failed:", err.message);
    return false;
  }
}

/**
 * Asynchronously synchronizes in-memory / JSON database changes into PostgreSQL.
 * Runs non-blocking to ensure zero user-facing latency.
 */
export async function syncToPostgres(db: DatabaseSchema): Promise<void> {
  const p = getPostgresPool();
  if (!p) return;

  try {
    const client = await p.connect();
    try {
      await client.query("BEGIN");

      // 1. Settings & Student Stats
      await client.query(
        `INSERT INTO site_settings (id, data, updated_at) 
         VALUES ('main', $1, NOW()) 
         ON CONFLICT (id) DO UPDATE SET data = EXCLUDED.data, updated_at = NOW()`,
        [JSON.stringify(db.settings)]
      );

      await client.query(
        `INSERT INTO student_stats (id, data, updated_at) 
         VALUES ('main', $1, NOW()) 
         ON CONFLICT (id) DO UPDATE SET data = EXCLUDED.data, updated_at = NOW()`,
        [JSON.stringify(db.studentStats)]
      );

      // 2. PPDB Applications
      if (Array.isArray(db.ppdbApplications)) {
        for (const app of db.ppdbApplications) {
          await client.query(
            `INSERT INTO ppdb_applications (
              id, registration_number, full_name, nisn, gender, birth_place, birth_date,
              origin_school, program_choice, parent_name, parent_phone, address, status,
              admin_notes, submitted_at, verified_by, custom_data
            ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17)
            ON CONFLICT (id) DO UPDATE SET
              registration_number = EXCLUDED.registration_number,
              full_name = EXCLUDED.full_name,
              nisn = EXCLUDED.nisn,
              gender = EXCLUDED.gender,
              birth_place = EXCLUDED.birth_place,
              birth_date = EXCLUDED.birth_date,
              origin_school = EXCLUDED.origin_school,
              program_choice = EXCLUDED.program_choice,
              parent_name = EXCLUDED.parent_name,
              parent_phone = EXCLUDED.parent_phone,
              address = EXCLUDED.address,
              status = EXCLUDED.status,
              admin_notes = EXCLUDED.admin_notes,
              submitted_at = EXCLUDED.submitted_at,
              verified_by = EXCLUDED.verified_by,
              custom_data = EXCLUDED.custom_data`,
            [
              app.id,
              app.registrationNumber,
              app.fullName,
              app.nisn || "",
              app.gender || "",
              app.birthPlace || "",
              app.birthDate || "",
              app.originSchool || "",
              app.programChoice || "",
              app.parentName || "",
              app.parentPhone || "",
              app.address || "",
              app.status || "pending",
              app.adminNotes || "",
              app.submittedAt || "",
              app.verifiedBy || "",
              JSON.stringify(app.customData || {}),
            ]
          );
        }
      }

      // 3. Posts
      if (Array.isArray(db.posts)) {
        for (const p of db.posts) {
          await client.query(
            `INSERT INTO posts (
              id, title, slug, category, excerpt, content, media_type,
              thumbnail_url, video_url, author, status, is_featured, published_at, read_time, views
            ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15)
            ON CONFLICT (id) DO UPDATE SET
              title = EXCLUDED.title,
              slug = EXCLUDED.slug,
              category = EXCLUDED.category,
              excerpt = EXCLUDED.excerpt,
              content = EXCLUDED.content,
              media_type = EXCLUDED.media_type,
              thumbnail_url = EXCLUDED.thumbnail_url,
              video_url = EXCLUDED.video_url,
              author = EXCLUDED.author,
              status = EXCLUDED.status,
              is_featured = EXCLUDED.is_featured,
              published_at = EXCLUDED.published_at,
              read_time = EXCLUDED.read_time,
              views = EXCLUDED.views`,
            [
              p.id,
              p.title,
              p.slug,
              p.category,
              p.excerpt,
              p.content,
              p.mediaType || "image",
              p.thumbnailUrl || "",
              p.videoUrl || "",
              p.author || "",
              p.status || "published",
              Boolean(p.isFeatured),
              p.publishedAt || "",
              p.readTime || "",
              p.views || 0,
            ]
          );
        }
      }

      // 4. Staff
      if (Array.isArray(db.staff)) {
        for (const s of db.staff) {
          await client.query(
            `INSERT INTO staff (id, full_name, nip_nuptk, position, department, subject_taught, education, photo_url, sort_order)
             VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
             ON CONFLICT (id) DO UPDATE SET
               full_name = EXCLUDED.full_name,
               nip_nuptk = EXCLUDED.nip_nuptk,
               position = EXCLUDED.position,
               department = EXCLUDED.department,
               subject_taught = EXCLUDED.subject_taught,
               education = EXCLUDED.education,
               photo_url = EXCLUDED.photo_url,
               sort_order = EXCLUDED.sort_order`,
            [
              s.id,
              s.fullName,
              s.nipNuptk || "",
              s.position || "",
              s.department || "",
              s.subjectTaught || "",
              s.education || "",
              s.photoUrl || "",
              s.sortOrder || 0,
            ]
          );
        }
      }

      // 5. Feedback Messages
      if (Array.isArray(db.feedbackMessages)) {
        for (const fb of db.feedbackMessages) {
          await client.query(
            `INSERT INTO feedback_messages (
              id, name, contact, subject, message, status, submitted_at, reply_message, replied_at, replied_by
            ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
            ON CONFLICT (id) DO UPDATE SET
              name = EXCLUDED.name,
              contact = EXCLUDED.contact,
              subject = EXCLUDED.subject,
              message = EXCLUDED.message,
              status = EXCLUDED.status,
              reply_message = EXCLUDED.reply_message,
              replied_at = EXCLUDED.replied_at,
              replied_by = EXCLUDED.replied_by`,
            [
              fb.id,
              fb.name,
              fb.contact,
              fb.subject,
              fb.message,
              fb.status || "unread",
              fb.submittedAt || "",
              fb.replyMessage || "",
              fb.repliedAt || "",
              fb.repliedBy || "",
            ]
          );
        }
      }

      // 6. Activity Logs (last 50)
      if (Array.isArray(db.activityLogs)) {
        for (const log of db.activityLogs.slice(0, 50)) {
          await client.query(
            `INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
             VALUES ($1, $2, $3, $4, $5, $6, $7)
             ON CONFLICT (id) DO NOTHING`,
            [
              log.id,
              log.timestamp,
              log.userName,
              log.userRole,
              log.action,
              log.target,
              log.details,
            ]
          );
        }
      }

      await client.query("COMMIT");
    } catch (err: any) {
      await client.query("ROLLBACK");
      console.error("[PostgreSQL] Transaction sync error:", err.message);
    } finally {
      client.release();
    }
  } catch (poolErr: any) {
    console.error("[PostgreSQL] Pool acquire error:", poolErr.message);
  }
}
