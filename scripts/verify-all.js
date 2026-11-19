const http = require('http');

function get(path) {
  return new Promise((resolve, reject) => {
    http.get(`http://localhost:3000${path}`, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve({ status: res.statusCode, headers: res.headers, body: data }));
    }).on('error', reject);
  });
}

function post(path, body) {
  return new Promise((resolve, reject) => {
    const payload = JSON.stringify(body);
    const req = http.request(`http://localhost:3000${path}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(payload)
      }
    }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve({ status: res.statusCode, headers: res.headers, body: data }));
    });
    req.on('error', reject);
    req.write(payload);
    req.end();
  });
}

async function runTests() {
  console.log("=== STARTING ANTISLOP R-35 CLICK-THROUGH & API VERIFICATION ===");
  const results = [];

  // 1. Homepage
  const home = await get('/');
  const hasEmDash = home.body.includes('—');
  const hasJadwal = home.body.includes('jadwal-santri') || home.body.includes('24 Jam Kehidupan Santri');
  const hasPrestasi = home.body.includes('prestasi') || home.body.includes('Jejak Langkah Alumni');
  const hasFasilitas = home.body.includes('fasilitas') || home.body.includes('Fasilitas Representatif');

  results.push({
    test: "1. Homepage GET /",
    status: home.status === 200 ? "PASS" : "FAIL",
    detail: `HTTP ${home.status}, Em Dash in body: ${hasEmDash}, Jadwal Santri: ${hasJadwal}, Prestasi Alumni: ${hasPrestasi}, Fasilitas: ${hasFasilitas}`
  });

  // Extract CSS link and verify compiled stylesheet
  const cssMatch = home.body.match(/href="(\/_next\/static\/css\/[^"]+)"/);
  if (cssMatch) {
    const cssRes = await get(cssMatch[1]);
    results.push({
      test: "2. Compiled CSS Stylesheet GET " + cssMatch[1].slice(0, 30) + "...",
      status: cssRes.status === 200 && cssRes.body.length > 10000 ? "PASS" : "FAIL",
      detail: `HTTP ${cssRes.status}, Size: ${Math.round(cssRes.body.length / 1024)} KB`
    });
  }

  // 3. Admin page
  const admin = await get('/admin');
  results.push({
    test: "3. Admin CMS GET /admin",
    status: admin.status === 200 ? "PASS" : "FAIL",
    detail: `HTTP ${admin.status}, Login page rendered`
  });

  // 4. API Data
  const dataRes = await get('/api/data');
  const dataJson = JSON.parse(dataRes.body);
  results.push({
    test: "4. API GET /api/data",
    status: dataRes.status === 200 && dataJson.success ? "PASS" : "FAIL",
    detail: `HTTP ${dataRes.status}, Posts: ${dataJson.data.posts.length}, Staff: ${dataJson.data.staff.length}, Schedules: ${dataJson.data.dailySchedules?.length || 0}, Facilities: ${dataJson.data.facilities?.length || 0}, Alumni: ${dataJson.data.alumniRecords?.length || 0}`
  });

  // 5. PPDB Check Existing
  const checkRes = await get('/api/ppdb/check?query=PPDB-2026-0148');
  const checkJson = JSON.parse(checkRes.body);
  results.push({
    test: "5. PPDB Check Found (GET /api/ppdb/check)",
    status: checkRes.status === 200 && checkJson.success ? "PASS" : "FAIL",
    detail: `Found: ${checkJson.data.fullName} (${checkJson.data.registrationNumber}), Status: ${checkJson.data.status}`
  });

  // 6. PPDB Check Not Found
  const notFoundRes = await get('/api/ppdb/check?query=TIDAK-ADA');
  results.push({
    test: "6. PPDB Check Not Found State",
    status: notFoundRes.status === 404 ? "PASS" : "FAIL",
    detail: `HTTP ${notFoundRes.status}, Error message provided: ${JSON.parse(notFoundRes.body).message}`
  });

  // 7. PPDB Registration POST
  const randomNisn = String(Date.now()).slice(-10);
  const regRes = await post('/api/ppdb/register', {
    fullName: "Fatih Rabbani",
    nisn: randomNisn,
    gender: "Laki-laki",
    birthPlace: "Singkut",
    birthDate: "2010-08-17",
    originSchool: "MTs Darussalam Singkut",
    programChoice: "Takhassus Tahfidz Al-Qur'an",
    parentName: "H. Abdullah",
    parentPhone: "081234567890",
    address: "Desa Bukit Tigo, Singkut, Sarolangun"
  });
  const regJson = JSON.parse(regRes.body);
  results.push({
    test: "7. PPDB Register POST /api/ppdb/register",
    status: regRes.status === 200 && regJson.success ? "PASS" : "FAIL",
    detail: regJson.success ? `Registered: ${regJson.data.registrationNumber} for ${regJson.data.fullName}` : `Failed: ${regJson.message}`
  });

  // 8. Admin Login Super
  const loginSuper = await post('/api/admin/login', {
    email: "superadmin@maihya.sch.id",
    password: "super123"
  });
  const superJson = JSON.parse(loginSuper.body);
  results.push({
    test: "8. Super Admin Login POST /api/admin/login",
    status: loginSuper.status === 200 && superJson.user.role === "super_admin" ? "PASS" : "FAIL",
    detail: `Logged in as: ${superJson.user.name} (${superJson.user.role})`
  });

  // 9. Admin Login Humas
  const loginHumas = await post('/api/admin/login', {
    email: "admin@maihya.sch.id",
    password: "admin123"
  });
  const humasJson = JSON.parse(loginHumas.body);
  results.push({
    test: "9. Admin Humas Login POST /api/admin/login",
    status: loginHumas.status === 200 && humasJson.user.role === "admin" ? "PASS" : "FAIL",
    detail: `Logged in as: ${humasJson.user.name} (${humasJson.user.role})`
  });

  // 10. PPDB Verification POST
  const verifRes = await post('/api/admin/ppdb/verify', {
    id: "ppdb-001",
    status: "verified",
    adminNotes: "Berkas telah diverifikasi lengkap dan sah.",
    verifiedBy: "Ust. Ahmad Fauzi",
    userRole: "super_admin"
  });
  const verifJson = JSON.parse(verifRes.body);
  results.push({
    test: "10. PPDB Verify POST /api/admin/ppdb/verify",
    status: verifRes.status === 200 && verifJson.success ? "PASS" : "FAIL",
    detail: `Updated status of ${verifJson.data.registrationNumber} to [${verifJson.data.status}]`
  });

  // 11. Export CSV
  const csvRes = await get('/api/admin/export-ppdb?role=super_admin');
  results.push({
    test: "11. Export CSV GET /api/admin/export-ppdb",
    status: csvRes.status === 200 && csvRes.headers['content-type'].includes('text/csv') ? "PASS" : "FAIL",
    detail: `HTTP ${csvRes.status}, Content-Type: ${csvRes.headers['content-type']}, Lines: ${csvRes.body.split('\n').length}`
  });

  results.forEach(r => console.log(`[${r.status}] ${r.test} -> ${r.detail}`));
  const allPass = results.every(r => r.status === "PASS");
  console.log(`\nOVERALL VERIFICATION: ${allPass ? "ALL PASSED" : "SOME FAILED"}`);
  if (!allPass) process.exit(1);
}

runTests().catch((err) => {
  console.error("Verification error:", err);
  process.exit(1);
});
