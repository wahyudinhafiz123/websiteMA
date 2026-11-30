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
              p.author ? String(p.author).slice(0, 100) : "",
              p.status ? String(p.status).slice(0, 50) : "published",
              Boolean(p.isFeatured),
              p.publishedAt ? String(p.publishedAt).slice(0, 100) : "",
              p.readTime ? String(p.readTime).slice(0, 50) : "",
              p.views || 0,
            ]
          );
        }
      }
      if (Array.isArray(db.staff)) {
        const staffIds = db.staff.map((s) => s.id);
        if (staffIds.length > 0) {
          await client.query(`DELETE FROM staff WHERE NOT (id = ANY($1::text[]))`, [staffIds]);
        } else {
          await client.query(`DELETE FROM staff`);
        }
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
              String(s.id).slice(0, 100),
              String(s.fullName || "").slice(0, 255),
              String(s.nipNuptk || "").slice(0, 50),
              String(s.position || "").slice(0, 255),
              String(s.department || "").slice(0, 100),
              String(s.subjectTaught || "").slice(0, 255),
              String(s.education || "").slice(0, 255),
              s.photoUrl || "",
              s.sortOrder || 0,
            ]
          );
        }
      }
      if (Array.isArray(db.alumniRecords)) {
        const alumniIds = db.alumniRecords.map((a) => a.id);
        if (alumniIds.length > 0) {
          await client.query(`DELETE FROM alumni_records WHERE NOT (id = ANY($1::text[]))`, [alumniIds]);
        } else {
          await client.query(`DELETE FROM alumni_records`);
        }
        for (const a of db.alumniRecords) {
          await client.query(
            `INSERT INTO alumni_records (id, name, graduation_year, origin_city, destination, faculty, memorization, category, photo_url)
             VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
             ON CONFLICT (id) DO UPDATE SET
               name = EXCLUDED.name,
               graduation_year = EXCLUDED.graduation_year,
               origin_city = EXCLUDED.origin_city,
               destination = EXCLUDED.destination,
               faculty = EXCLUDED.faculty,
               memorization = EXCLUDED.memorization,
               category = EXCLUDED.category,
               photo_url = EXCLUDED.photo_url`,
            [
              String(a.id).slice(0, 100),
              String(a.name || "").slice(0, 255),
              String(a.graduationYear || "").slice(0, 50),
              String(a.originCity || "").slice(0, 100),
              String(a.destination || "").slice(0, 255),
              String(a.faculty || "").slice(0, 255),
              String(a.memorization || "").slice(0, 100),
              String(a.category || "").slice(0, 100),
              a.photoUrl || "",
            ]
          );
        }
      }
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
      if (Array.isArray(db.activityLogs)) {
        for (const log of db.activityLogs.slice(0, 50)) {
          await client.query(
            `INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
             VALUES ($1, $2, $3, $4, $5, $6, $7)
             ON CONFLICT (id) DO NOTHING`,
            [
              String(log.id).slice(0, 100),
              String(log.timestamp || "").slice(0, 100),
              String(log.userName || "").slice(0, 100),
              String(log.userRole || "").slice(0, 50),
              String(log.action || "").slice(0, 100),
              String(log.target || "").slice(0, 100),
              log.details || "",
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

/**
 * Loads the complete database schema from the remote PostgreSQL database.
 */
export async function loadFromPostgres(): Promise<DatabaseSchema | null> {
  const p = getPostgresPool();
  if (!p) return null;

  try {
    const client = await p.connect();
    try {
      const settingsRes = await client.query("SELECT data FROM site_settings WHERE id = 'main'");
      const statsRes = await client.query("SELECT data FROM student_stats WHERE id = 'main'");

      if (settingsRes.rows.length === 0) {
        return null;
      }

      const settings = settingsRes.rows[0].data;
      const studentStats = statsRes.rows[0]?.data || null;
      const postsRes = await client.query("SELECT * FROM posts ORDER BY published_at DESC, created_at DESC");
      const posts = postsRes.rows.map((r: any) => ({
        id: r.id,
        title: r.title,
        slug: r.slug,
        category: r.category,
        excerpt: r.excerpt,
        content: r.content,
        mediaType: r.media_type || "image",
        thumbnailUrl: r.thumbnail_url || "",
        videoUrl: r.video_url || "",
        author: r.author || "",
        status: r.status || "published",
        isFeatured: Boolean(r.is_featured),
        publishedAt: r.published_at || "",
        readTime: r.read_time || "",
        views: r.views || 0,
      }));
      const staffRes = await client.query("SELECT * FROM staff ORDER BY sort_order ASC, id ASC");
      const staff = staffRes.rows.map((r: any) => ({
        id: r.id,
        fullName: r.full_name,
        nipNuptk: r.nip_nuptk || "",
        position: r.position || "",
        department: r.department || "",
        subjectTaught: r.subject_taught || "",
        education: r.education || "",
        photoUrl: r.photo_url || "",
        sortOrder: r.sort_order || 0,
      }));
      const ppdbRes = await client.query("SELECT * FROM ppdb_applications ORDER BY created_at DESC, id DESC");
      const ppdbApplications = ppdbRes.rows.map((r: any) => ({
        id: r.id,
        registrationNumber: r.registration_number,
        fullName: r.full_name,
        nisn: r.nisn || "",
        gender: r.gender || "",
        birthPlace: r.birth_place || "",
        birthDate: r.birth_date || "",
        originSchool: r.origin_school || "",
        programChoice: r.program_choice || "",
        parentName: r.parent_name || "",
        parentPhone: r.parent_phone || "",
        address: r.address || "",
        status: r.status || "pending",
        adminNotes: r.admin_notes || "",
        submittedAt: r.submitted_at || "",
        verifiedBy: r.verified_by || "",
        customData: r.custom_data || {},
      }));
      const facRes = await client.query("SELECT * FROM facilities ORDER BY id ASC");
      const facilities = facRes.rows.map((r: any) => ({
        id: r.id,
        name: r.name,
        category: r.category,
        capacity: r.capacity || "",
        description: r.description || "",
        features: Array.isArray(r.features) ? r.features : [],
        imageUrl: r.image_url || "",
      }));
      const extraRes = await client.query("SELECT * FROM extracurriculars ORDER BY id ASC");
      const extracurriculars = extraRes.rows.map((r: any) => ({
        id: r.id,
        name: r.name,
        category: r.category,
        schedule: r.schedule || "",
        coach: r.coach || "",
        description: r.description || "",
        achievements: Array.isArray(r.achievements) ? r.achievements : [],
        imageUrl: r.image_url || "",
      }));
      const alumniRes = await client.query("SELECT * FROM alumni_records ORDER BY id ASC");
      const alumniRecords = alumniRes.rows.map((r: any) => ({
        id: r.id,
        name: r.name,
        graduationYear: r.graduation_year || "",
        originCity: r.origin_city || "",
        destination: r.destination || "",
        faculty: r.faculty || "",
        memorization: r.memorization || "",
        category: r.category || "",
        photoUrl: r.photo_url || "",
      }));
      const schedRes = await client.query("SELECT * FROM daily_schedules ORDER BY id ASC");
      const dailySchedules = schedRes.rows.map((r: any) => ({
        id: r.id,
        timeRange: r.time_range || "",
        activity: r.activity || "",
        category: r.category || "",
        description: r.description || "",
        location: r.location || "",
      }));
      const galRes = await client.query("SELECT * FROM gallery_items ORDER BY id ASC");
      const gallery = galRes.rows.map((r: any) => ({
        id: r.id,
        title: r.title || "",
        category: r.category || "",
        imageUrl: r.image_url || "",
        caption: r.caption || "",
        date: r.date || "",
      }));
      const agendaRes = await client.query("SELECT * FROM agendas ORDER BY id ASC");
      const agendas = agendaRes.rows.map((r: any) => ({
        id: r.id,
        title: r.title || "",
        description: r.description || "",
        startDate: r.start_date || r.date || "",
        endDate: r.end_date || undefined,
        location: r.location || "",
        category: (r.category || "Akademik") as any,
        semester: (r.semester || "Ganjil") as any,
        academicYear: r.academic_year || "2026/2027",
      }));
      const partnerRes = await client.query("SELECT * FROM partners ORDER BY id ASC");
      const partners = partnerRes.rows.map((r: any) => ({
        id: r.id,
        name: r.name || "",
        fullName: r.full_name || r.name || "",
        location: r.location || "Indonesia",
        category: r.category || "Kemitraan",
        badge: r.badge || "Kerjasama",
        description: r.description || "",
        logoUrl: r.logo_url || "",
        websiteUrl: r.website_url || "",
        accentColor: r.accent_color || undefined,
        bgColor: r.bg_color || undefined,
        emblemText: r.emblem_text || undefined,
      }));
      const fbRes = await client.query("SELECT * FROM feedback_messages ORDER BY id DESC");
      const feedbackMessages = fbRes.rows.map((r: any) => ({
        id: r.id,
        name: r.name || "",
        contact: r.contact || "",
        subject: r.subject || "",
        message: r.message || "",
        status: r.status || "unread",
        submittedAt: r.submitted_at || "",
        replyMessage: r.reply_message || "",
        repliedAt: r.replied_at || "",
        repliedBy: r.replied_by || "",
      }));
      const logRes = await client.query("SELECT * FROM activity_logs ORDER BY id DESC LIMIT 100");
      const activityLogs = logRes.rows.map((r: any) => ({
        id: r.id,
        timestamp: r.timestamp || "",
        userName: r.user_name || "",
        userRole: r.user_role || "admin",
        action: r.action || "",
        target: r.target || "",
        details: r.details || "",
      }));

      return {
        settings,
        studentStats,
        posts,
        staff,
        ppdbApplications,
        facilities,
        extracurriculars,
        educationPillars: [],
        alumniRecords,
        dailySchedules,
        gallery,
        agendas,
        partners,
        feedbackMessages,
        activityLogs,
      };
    } finally {
      client.release();
    }
  } catch (err: any) {
    console.error("[PostgreSQL] Error loading database from Postgres:", err.message);
    return null;
  }
}
