const fs = require("fs");
const path = require("path");

const dbPath = path.join(__dirname, "..", "data", "db.json");
const db = JSON.parse(fs.readFileSync(dbPath, "utf8"));

function escapeSql(str) {
  if (str === null || str === undefined) return "NULL";
  if (typeof str === "boolean") return str ? "TRUE" : "FALSE";
  if (typeof str === "number") return str;
  return "'" + String(str).replace(/'/g, "''") + "'";
}

function jsonSql(obj) {
  if (!obj) return "NULL";
  return "'" + JSON.stringify(obj).replace(/'/g, "''") + "'::jsonb";
}

let sql = `-- Database Schema and Initial Data for MA Ihya' As-Sunnah Singkut
-- Generated on ${new Date().toISOString()}

-- 1. Site Settings
CREATE TABLE IF NOT EXISTS site_settings (
    id VARCHAR(50) PRIMARY KEY,
    data JSONB NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 2. Student Statistics
CREATE TABLE IF NOT EXISTS student_stats (
    id VARCHAR(50) PRIMARY KEY,
    data JSONB NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 3. PPDB Applications
CREATE TABLE IF NOT EXISTS ppdb_applications (
    id VARCHAR(100) PRIMARY KEY,
    registration_number VARCHAR(50) UNIQUE NOT NULL,
    full_name VARCHAR(255) NOT NULL,
    nisn VARCHAR(50),
    gender VARCHAR(20),
    birth_place VARCHAR(100),
    birth_date VARCHAR(50),
    origin_school VARCHAR(255),
    program_choice VARCHAR(100),
    parent_name VARCHAR(255),
    parent_phone VARCHAR(50),
    address TEXT,
    status VARCHAR(50) DEFAULT 'pending',
    admin_notes TEXT,
    submitted_at VARCHAR(100),
    verified_by VARCHAR(100),
    custom_data JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 4. Posts / News / Articles
CREATE TABLE IF NOT EXISTS posts (
    id VARCHAR(100) PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    category VARCHAR(100),
    excerpt TEXT,
    content TEXT,
    media_type VARCHAR(50) DEFAULT 'image',
    thumbnail_url TEXT,
    video_url TEXT,
    author VARCHAR(100),
    status VARCHAR(50) DEFAULT 'published',
    is_featured BOOLEAN DEFAULT FALSE,
    published_at VARCHAR(100),
    read_time VARCHAR(50),
    views INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 5. Staff & Teachers
CREATE TABLE IF NOT EXISTS staff (
    id VARCHAR(100) PRIMARY KEY,
    full_name VARCHAR(255) NOT NULL,
    nip_nuptk VARCHAR(50),
    position VARCHAR(255),
    department VARCHAR(100),
    subject_taught VARCHAR(255),
    education VARCHAR(255),
    photo_url TEXT,
    sort_order INTEGER DEFAULT 0
);

-- 6. Facilities
CREATE TABLE IF NOT EXISTS facilities (
    id VARCHAR(100) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    category VARCHAR(100),
    capacity VARCHAR(100),
    description TEXT,
    features JSONB,
    image_url TEXT
);

-- 7. Extracurriculars
CREATE TABLE IF NOT EXISTS extracurriculars (
    id VARCHAR(100) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    category VARCHAR(100),
    schedule VARCHAR(100),
    coach VARCHAR(100),
    description TEXT,
    achievements JSONB,
    image_url TEXT
);

-- 8. Alumni Records
CREATE TABLE IF NOT EXISTS alumni_records (
    id VARCHAR(100) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    graduation_year VARCHAR(50),
    origin_city VARCHAR(100),
    destination VARCHAR(255),
    faculty VARCHAR(255),
    memorization VARCHAR(100),
    category VARCHAR(100),
    photo_url TEXT
);

-- 9. Daily Schedules
CREATE TABLE IF NOT EXISTS daily_schedules (
    id VARCHAR(100) PRIMARY KEY,
    time_range VARCHAR(50),
    activity VARCHAR(255),
    category VARCHAR(100),
    description TEXT,
    location VARCHAR(100)
);

-- 10. Gallery Items
CREATE TABLE IF NOT EXISTS gallery_items (
    id VARCHAR(100) PRIMARY KEY,
    title VARCHAR(255),
    category VARCHAR(100),
    image_url TEXT,
    caption TEXT,
    date VARCHAR(50)
);

-- 11. Agendas / Academic Calendar
CREATE TABLE IF NOT EXISTS agendas (
    id VARCHAR(100) PRIMARY KEY,
    title VARCHAR(255),
    date VARCHAR(50),
    time VARCHAR(50),
    location VARCHAR(255),
    description TEXT,
    category VARCHAR(100)
);

-- 12. Partners
CREATE TABLE IF NOT EXISTS partners (
    id VARCHAR(100) PRIMARY KEY,
    name VARCHAR(255),
    category VARCHAR(100),
    logo_url TEXT,
    website_url TEXT,
    description TEXT
);

-- 13. Feedback Messages
CREATE TABLE IF NOT EXISTS feedback_messages (
    id VARCHAR(100) PRIMARY KEY,
    name VARCHAR(255),
    contact VARCHAR(100),
    subject VARCHAR(255),
    message TEXT,
    status VARCHAR(50) DEFAULT 'unread',
    submitted_at VARCHAR(100),
    reply_message TEXT,
    replied_at VARCHAR(100),
    replied_by VARCHAR(100)
);

-- 14. Activity Logs
CREATE TABLE IF NOT EXISTS activity_logs (
    id VARCHAR(100) PRIMARY KEY,
    timestamp VARCHAR(100),
    user_name VARCHAR(100),
    user_role VARCHAR(50),
    action VARCHAR(100),
    target VARCHAR(100),
    details TEXT
);

-- SEED DATA
`;

// Insert settings
sql += `\n-- Seed Settings\nINSERT INTO site_settings (id, data) VALUES ('main', ${jsonSql(db.settings)}) ON CONFLICT (id) DO UPDATE SET data = EXCLUDED.data;\n`;

// Insert student stats
sql += `\n-- Seed Student Stats\nINSERT INTO student_stats (id, data) VALUES ('main', ${jsonSql(db.studentStats)}) ON CONFLICT (id) DO UPDATE SET data = EXCLUDED.data;\n`;

// Insert PPDB applications
if (Array.isArray(db.ppdbApplications) && db.ppdbApplications.length > 0) {
  sql += `\n-- Seed PPDB Applications\n`;
  for (const app of db.ppdbApplications) {
    sql += `INSERT INTO ppdb_applications (id, registration_number, full_name, nisn, gender, birth_place, birth_date, origin_school, program_choice, parent_name, parent_phone, address, status, admin_notes, submitted_at, verified_by, custom_data)
VALUES (${escapeSql(app.id)}, ${escapeSql(app.registrationNumber)}, ${escapeSql(app.fullName)}, ${escapeSql(app.nisn)}, ${escapeSql(app.gender)}, ${escapeSql(app.birthPlace)}, ${escapeSql(app.birthDate)}, ${escapeSql(app.originSchool)}, ${escapeSql(app.programChoice)}, ${escapeSql(app.parentName)}, ${escapeSql(app.parentPhone)}, ${escapeSql(app.address)}, ${escapeSql(app.status)}, ${escapeSql(app.adminNotes)}, ${escapeSql(app.submittedAt)}, ${escapeSql(app.verifiedBy)}, ${jsonSql(app.customData)})
ON CONFLICT (id) DO NOTHING;\n`;
  }
}

// Insert Posts
if (Array.isArray(db.posts) && db.posts.length > 0) {
  sql += `\n-- Seed Posts\n`;
  for (const p of db.posts) {
    sql += `INSERT INTO posts (id, title, slug, category, excerpt, content, media_type, thumbnail_url, video_url, author, status, is_featured, published_at, read_time, views)
VALUES (${escapeSql(p.id)}, ${escapeSql(p.title)}, ${escapeSql(p.slug)}, ${escapeSql(p.category)}, ${escapeSql(p.excerpt)}, ${escapeSql(p.content)}, ${escapeSql(p.mediaType)}, ${escapeSql(p.thumbnailUrl)}, ${escapeSql(p.videoUrl)}, ${escapeSql(p.author)}, ${escapeSql(p.status)}, ${escapeSql(p.isFeatured)}, ${escapeSql(p.publishedAt)}, ${escapeSql(p.readTime)}, ${p.views || 0})
ON CONFLICT (id) DO NOTHING;\n`;
  }
}

// Insert Staff
if (Array.isArray(db.staff) && db.staff.length > 0) {
  sql += `\n-- Seed Staff\n`;
  for (const s of db.staff) {
    sql += `INSERT INTO staff (id, full_name, nip_nuptk, position, department, subject_taught, education, photo_url, sort_order)
VALUES (${escapeSql(s.id)}, ${escapeSql(s.fullName)}, ${escapeSql(s.nipNuptk)}, ${escapeSql(s.position)}, ${escapeSql(s.department)}, ${escapeSql(s.subjectTaught)}, ${escapeSql(s.education)}, ${escapeSql(s.photoUrl)}, ${s.sortOrder || 0})
ON CONFLICT (id) DO NOTHING;\n`;
  }
}

// Insert Facilities
if (Array.isArray(db.facilities) && db.facilities.length > 0) {
  sql += `\n-- Seed Facilities\n`;
  for (const f of db.facilities) {
    sql += `INSERT INTO facilities (id, name, category, capacity, description, features, image_url)
VALUES (${escapeSql(f.id)}, ${escapeSql(f.name)}, ${escapeSql(f.category)}, ${escapeSql(f.capacity)}, ${escapeSql(f.description)}, ${jsonSql(f.features)}, ${escapeSql(f.imageUrl)})
ON CONFLICT (id) DO NOTHING;\n`;
  }
}

// Insert Extracurriculars
if (Array.isArray(db.extracurriculars) && db.extracurriculars.length > 0) {
  sql += `\n-- Seed Extracurriculars\n`;
  for (const e of db.extracurriculars) {
    sql += `INSERT INTO extracurriculars (id, name, category, schedule, coach, description, achievements, image_url)
VALUES (${escapeSql(e.id)}, ${escapeSql(e.name)}, ${escapeSql(e.category)}, ${escapeSql(e.schedule)}, ${escapeSql(e.coach)}, ${escapeSql(e.description)}, ${jsonSql(e.achievements)}, ${escapeSql(e.imageUrl)})
ON CONFLICT (id) DO NOTHING;\n`;
  }
}

// Insert Alumni
if (Array.isArray(db.alumniRecords) && db.alumniRecords.length > 0) {
  sql += `\n-- Seed Alumni\n`;
  for (const a of db.alumniRecords) {
    sql += `INSERT INTO alumni_records (id, name, graduation_year, origin_city, destination, faculty, memorization, category, photo_url)
VALUES (${escapeSql(a.id)}, ${escapeSql(a.name)}, ${escapeSql(a.graduationYear)}, ${escapeSql(a.originCity)}, ${escapeSql(a.destination)}, ${escapeSql(a.faculty)}, ${escapeSql(a.memorization)}, ${escapeSql(a.category)}, ${escapeSql(a.photoUrl)})
ON CONFLICT (id) DO NOTHING;\n`;
  }
}

// Insert Daily Schedules
if (Array.isArray(db.dailySchedules) && db.dailySchedules.length > 0) {
  sql += `\n-- Seed Daily Schedules\n`;
  for (const s of db.dailySchedules) {
    sql += `INSERT INTO daily_schedules (id, time_range, activity, category, description, location)
VALUES (${escapeSql(s.id)}, ${escapeSql(s.timeRange)}, ${escapeSql(s.activity)}, ${escapeSql(s.category)}, ${escapeSql(s.description)}, ${escapeSql(s.location)})
ON CONFLICT (id) DO NOTHING;\n`;
  }
}

// Insert Gallery
if (Array.isArray(db.gallery) && db.gallery.length > 0) {
  sql += `\n-- Seed Gallery\n`;
  for (const g of db.gallery) {
    sql += `INSERT INTO gallery_items (id, title, category, image_url, caption, date)
VALUES (${escapeSql(g.id)}, ${escapeSql(g.title)}, ${escapeSql(g.category)}, ${escapeSql(g.imageUrl)}, ${escapeSql(g.caption)}, ${escapeSql(g.date)})
ON CONFLICT (id) DO NOTHING;\n`;
  }
}

// Insert Agendas
if (Array.isArray(db.agendas) && db.agendas.length > 0) {
  sql += `\n-- Seed Agendas\n`;
  for (const ag of db.agendas) {
    sql += `INSERT INTO agendas (id, title, date, time, location, description, category)
VALUES (${escapeSql(ag.id)}, ${escapeSql(ag.title)}, ${escapeSql(ag.date)}, ${escapeSql(ag.time)}, ${escapeSql(ag.location)}, ${escapeSql(ag.description)}, ${escapeSql(ag.category)})
ON CONFLICT (id) DO NOTHING;\n`;
  }
}

// Insert Partners
if (Array.isArray(db.partners) && db.partners.length > 0) {
  sql += `\n-- Seed Partners\n`;
  for (const p of db.partners) {
    sql += `INSERT INTO partners (id, name, category, logo_url, website_url, description)
VALUES (${escapeSql(p.id)}, ${escapeSql(p.name)}, ${escapeSql(p.category)}, ${escapeSql(p.logoUrl)}, ${escapeSql(p.websiteUrl)}, ${escapeSql(p.description)})
ON CONFLICT (id) DO NOTHING;\n`;
  }
}

// Insert Feedback Messages
if (Array.isArray(db.feedbackMessages) && db.feedbackMessages.length > 0) {
  sql += `\n-- Seed Feedback\n`;
  for (const fb of db.feedbackMessages) {
    sql += `INSERT INTO feedback_messages (id, name, contact, subject, message, status, submitted_at, reply_message, replied_at, replied_by)
VALUES (${escapeSql(fb.id)}, ${escapeSql(fb.name)}, ${escapeSql(fb.contact)}, ${escapeSql(fb.subject)}, ${escapeSql(fb.message)}, ${escapeSql(fb.status)}, ${escapeSql(fb.submittedAt)}, ${escapeSql(fb.replyMessage)}, ${escapeSql(fb.repliedAt)}, ${escapeSql(fb.repliedBy)})
ON CONFLICT (id) DO NOTHING;\n`;
  }
}

// Insert Activity Logs
if (Array.isArray(db.activityLogs) && db.activityLogs.length > 0) {
  sql += `\n-- Seed Activity Logs\n`;
  for (const log of db.activityLogs) {
    sql += `INSERT INTO activity_logs (id, timestamp, user_name, user_role, action, target, details)
VALUES (${escapeSql(log.id)}, ${escapeSql(log.timestamp)}, ${escapeSql(log.userName)}, ${escapeSql(log.userRole)}, ${escapeSql(log.action)}, ${escapeSql(log.target)}, ${escapeSql(log.details)})
ON CONFLICT (id) DO NOTHING;\n`;
  }
}

const outPath = path.join(__dirname, "..", "init-db.sql");
fs.writeFileSync(outPath, sql, "utf8");
console.log("Generated init-db.sql successfully at " + outPath);
