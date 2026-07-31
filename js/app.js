/* Zena static app — i18n + localStorage database + interactivity */
const LANGS = [
  { code: "en", label: "English", short: "EN" },
  { code: "zh", label: "中文", short: "中文" },
  { code: "vi", label: "Tiếng Việt", short: "VI" },
];
const DEFAULT_LANG = "en";
const DB_KEY = "zena_db_v1";
const ADMIN_PASSWORD = "zena2026";

const T = {
  "announce.line": {
    en: "Book professional massage & spa at home, 24/7 — trusted therapists, transparent pricing.",
    zh: "全天候在家预约专业按摩与水疗 —— 可信赖的技师，价格透明。",
    vi: "Đặt lịch massage & spa tại nhà 24/7 — kỹ thuật viên uy tín, giá minh bạch.",
  },
  "nav.home": { en: "Home", zh: "首页", vi: "Trang chủ" },
  "nav.services": { en: "Services", zh: "服务", vi: "Dịch vụ" },
  "nav.therapists": { en: "Therapists", zh: "技师", vi: "Kỹ thuật viên" },
  "nav.about": { en: "About", zh: "关于我们", vi: "Về chúng tôi" },
  "nav.partner": { en: "Become a partner", zh: "成为合作伙伴", vi: "Trở thành đối tác" },
  "nav.booking": { en: "Book now", zh: "立即预约", vi: "Đặt lịch ngay" },
  "nav.admin": { en: "Admin", zh: "管理", vi: "Quản trị" },
  "feature.home.title": { en: "At-home service", zh: "上门服务", vi: "Phục vụ tại nhà" },
  "feature.home.desc": {
    en: "Therapists come to you, anywhere in the city.",
    zh: "技师上门服务，覆盖全城。",
    vi: "Kỹ thuật viên đến tận nơi, khắp thành phố.",
  },
  "feature.safe.title": { en: "Verified & safe", zh: "认证与安全", vi: "Xác minh & an toàn" },
  "feature.safe.desc": {
    en: "Every therapist is background-checked and rated.",
    zh: "每位技师均经过背景审核与评分。",
    vi: "Mọi kỹ thuật viên đều được kiểm tra và đánh giá.",
  },
  "feature.city.title": { en: "24/7 nationwide", zh: "全国 24/7", vi: "Toàn quốc 24/7" },
  "feature.city.desc": {
    en: "Available around the clock in major cities.",
    zh: "主要城市全天候可用。",
    vi: "Phục vụ suốt ngày đêm tại các thành phố lớn.",
  },
  "banner.massage.tag": { en: "Massage", zh: "按摩", vi: "Massage" },
  "banner.massage.title": { en: "Relaxing massage at home", zh: "居家放松按摩", vi: "Massage thư giãn tại nhà" },
  "banner.massage.desc": {
    en: "Body, foot and therapeutic massage delivered to your door.",
    zh: "全身、足部及理疗按摩送到您家门口。",
    vi: "Massage body, chân và trị liệu ngay tại nhà bạn.",
  },
  "banner.beauty.tag": { en: "Beauty & Spa", zh: "美容与水疗", vi: "Làm đẹp & Spa" },
  "banner.beauty.title": { en: "Beauty & skincare on demand", zh: "随需美容护肤", vi: "Làm đẹp & chăm sóc da theo yêu cầu" },
  "banner.beauty.desc": {
    en: "Facials, waxing and skincare by certified specialists.",
    zh: "由认证专家提供面部护理、脱毛和护肤。",
    vi: "Chăm sóc da mặt, wax và skincare bởi chuyên viên.",
  },
  "banner.cta": { en: "Book this service", zh: "预约此服务", vi: "Đặt dịch vụ này" },
  "tech.heading": { en: "Featured therapists", zh: "精选技师", vi: "Kỹ thuật viên nổi bật" },
  "tech.sub": {
    en: "Highly rated, hand-picked professionals ready to serve you.",
    zh: "高评分、精挑细选的专业人员，随时为您服务。",
    vi: "Chuyên viên được tuyển chọn, đánh giá cao, sẵn sàng phục vụ.",
  },
  "tech.all": { en: "All", zh: "全部", vi: "Tất cả" },
  "tech.book": { en: "Book", zh: "预约", vi: "Đặt lịch" },
  "tech.reviews": { en: "reviews", zh: "评价", vi: "đánh giá" },
  "cat.massage": { en: "Massage", zh: "按摩", vi: "Massage" },
  "cat.spa": { en: "Spa", zh: "水疗", vi: "Spa" },
  "cat.beauty": { en: "Beauty", zh: "美容", vi: "Làm đẹp" },
  "cat.therapy": { en: "Therapy", zh: "理疗", vi: "Trị liệu" },
  "info.heading": { en: "Why choose Zena", zh: "为何选择 Zena", vi: "Vì sao chọn Zena" },
  "info.sub": {
    en: "A booking platform built around your comfort and safety.",
    zh: "围绕您的舒适与安全打造的预约平台。",
    vi: "Nền tảng đặt lịch xây dựng quanh sự thoải mái và an toàn của bạn.",
  },
  "info.f1.title": { en: "Instant booking", zh: "即时预约", vi: "Đặt lịch tức thì" },
  "info.f1.desc": {
    en: "Reserve a therapist in under a minute, any time of day.",
    zh: "不到一分钟即可预约技师，全天候可用。",
    vi: "Đặt kỹ thuật viên trong chưa đầy một phút, bất kỳ lúc nào.",
  },
  "info.f2.title": { en: "Transparent pricing", zh: "价格透明", vi: "Giá minh bạch" },
  "info.f2.desc": {
    en: "See the full price up front — no hidden fees.",
    zh: "预先查看全部价格 —— 无隐藏费用。",
    vi: "Xem trọn giá từ đầu — không phí ẩn.",
  },
  "info.f3.title": { en: "Secure payments", zh: "安全支付", vi: "Thanh toán an toàn" },
  "info.f3.desc": {
    en: "Pay safely in-app with full protection.",
    zh: "在应用内安全支付，全程保障。",
    vi: "Thanh toán an toàn trong ứng dụng, bảo vệ trọn vẹn.",
  },
  "info.f4.title": { en: "Quality guarantee", zh: "质量保证", vi: "Đảm bảo chất lượng" },
  "info.f4.desc": {
    en: "Not satisfied? We make it right, every time.",
    zh: "不满意？我们每次都会妥善处理。",
    vi: "Chưa hài lòng? Chúng tôi luôn khắc phục.",
  },
  "team.tag": { en: "Our team", zh: "我们的团队", vi: "Đội ngũ của chúng tôi" },
  "team.heading": {
    en: "A professional team you can trust",
    zh: "值得信赖的专业团队",
    vi: "Đội ngũ chuyên nghiệp bạn có thể tin tưởng",
  },
  "team.desc": {
    en: "Trained, certified and continuously evaluated to deliver a five-star experience every visit.",
    zh: "经过培训、认证并持续评估，每次到访都带来五星体验。",
    vi: "Được đào tạo, chứng nhận và đánh giá liên tục để mang lại trải nghiệm 5 sao mỗi lần.",
  },
  "team.stat1": { en: "Verified therapists", zh: "认证技师", vi: "Kỹ thuật viên đã xác minh" },
  "team.stat2": { en: "Bookings completed", zh: "完成预约", vi: "Lượt đặt hoàn thành" },
  "team.stat3": { en: "Average rating", zh: "平均评分", vi: "Đánh giá trung bình" },
  "footer.tagline": {
    en: "The 24/7 platform to book massage & spa at home.",
    zh: "全天候在家预约按摩与水疗的平台。",
    vi: "Nền tảng đặt lịch massage & spa tại nhà 24/7.",
  },
  "footer.company": { en: "Company", zh: "公司", vi: "Công ty" },
  "footer.support": { en: "Support", zh: "支持", vi: "Hỗ trợ" },
  "footer.download": { en: "Get the app", zh: "获取应用", vi: "Tải ứng dụng" },
  "footer.rights": { en: "All rights reserved.", zh: "版权所有。", vi: "Bảo lưu mọi quyền." },
  "footer.about": { en: "About us", zh: "关于我们", vi: "Về chúng tôi" },
  "footer.careers": { en: "Careers", zh: "招聘", vi: "Tuyển dụng" },
  "footer.blog": { en: "Blog", zh: "博客", vi: "Blog" },
  "footer.help": { en: "Help center", zh: "帮助中心", vi: "Trung tâm trợ giúp" },
  "footer.terms": { en: "Terms", zh: "条款", vi: "Điều khoản" },
  "footer.privacy": { en: "Privacy", zh: "隐私", vi: "Bảo mật" },
  "admin.title": { en: "Zena Admin", zh: "Zena 管理", vi: "Quản trị Zena" },
  "admin.login": { en: "Sign in", zh: "登录", vi: "Đăng nhập" },
  "admin.password": { en: "Password", zh: "密码", vi: "Mật khẩu" },
  "admin.wrong": { en: "Incorrect password", zh: "密码错误", vi: "Sai mật khẩu" },
  "admin.logout": { en: "Log out", zh: "退出", vi: "Đăng xuất" },
  "admin.view": { en: "View site", zh: "查看网站", vi: "Xem trang" },
  "db.title": { en: "Database", zh: "数据库", vi: "Cơ sở dữ liệu" },
  "db.subtitle": {
    en: "Client-side store (browser localStorage). Changes apply on this device and update the live site.",
    zh: "客户端存储（浏览器 localStorage）。更改在本设备生效并更新前台页面。",
    vi: "Kho dữ liệu phía trình duyệt (localStorage). Thay đổi áp dụng trên thiết bị này và cập nhật trang.",
  },
  "db.hero": { en: "Hero content", zh: "首页内容", vi: "Nội dung hero" },
  "db.technicians": { en: "Therapist profiles", zh: "技师资料", vi: "Hồ sơ kỹ thuật viên" },
  "db.save": { en: "Save to database", zh: "保存到数据库", vi: "Lưu vào CSDL" },
  "db.saved": { en: "Saved", zh: "已保存", vi: "Đã lưu" },
  "db.reset": { en: "Reset to defaults", zh: "恢复默认", vi: "Đặt lại mặc định" },
  "db.export": { en: "Export JSON", zh: "导出 JSON", vi: "Xuất JSON" },
  "db.import": { en: "Import JSON", zh: "导入 JSON", vi: "Nhập JSON" },
  "db.add": { en: "Add profile", zh: "添加资料", vi: "Thêm hồ sơ" },
  "db.remove": { en: "Remove", zh: "删除", vi: "Xóa" },
  "db.stats": { en: "Store stats", zh: "存储统计", vi: "Thống kê kho" },
  "db.records": { en: "records", zh: "条记录", vi: "bản ghi" },
  "db.storage": { en: "Storage key", zh: "存储键", vi: "Khóa lưu trữ" },
  "db.empty": { en: "Role / title", zh: "职位", vi: "Vai trò" },
  "db.location": { en: "Location", zh: "地点", vi: "Địa điểm" },
  "db.name": { en: "Name", zh: "姓名", vi: "Tên" },
  "db.image": { en: "Image path", zh: "图片路径", vi: "Đường dẫn ảnh" },
  "db.category": { en: "Category", zh: "分类", vi: "Danh mục" },
  "db.rating": { en: "Rating", zh: "评分", vi: "Đánh giá" },
  "db.reviews": { en: "Reviews", zh: "评价数", vi: "Số đánh giá" },
  "db.badge": { en: "Badge", zh: "徽章", vi: "Huy hiệu" },
  "db.htitle": { en: "Title", zh: "标题", vi: "Tiêu đề" },
  "db.desc": { en: "Description", zh: "描述", vi: "Mô tả" },
  "db.bookings": { en: "Bookings", zh: "预约数", vi: "Lượt đặt" },
};

/* DB bridge — prefers ZenaDB (js/db.js) */
function _db() {
  if (window.ZenaDB) return window.ZenaDB;
  throw new Error("ZenaDB not loaded — include js/db.js before app.js");
}

function defaultDb() { return _db().defaultDb(); }
async function loadDb() { return _db().loadDb(); }
async function saveDb(db, password) { return _db().saveDb(db, password); }
async function resetDb(password) { return _db().resetDb(password); }
function exportDb() { return _db().exportDb(db); }
function importDb(file, onDone) {
  _db().importDbFile(file).then((data) => onDone && onDone(true, data)).catch(() => onDone && onDone(false));
}


let currentLang = localStorage.getItem("zena-lang") || DEFAULT_LANG;
let activeFilter = "all";
let db = defaultDb();

function t(key) {
  const e = T[key];
  if (!e) return key;
  return e[currentLang] || e[DEFAULT_LANG] || key;
}

function tx(obj) {
  if (!obj) return "";
  return obj[currentLang] || obj[DEFAULT_LANG] || "";
}

function applyI18n() {
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.getAttribute("data-i18n"));
  });
  const badge = document.getElementById("hero-badge-text");
  if (badge) badge.textContent = tx(db.hero.badge);
  const title = document.getElementById("hero-title");
  if (title) title.textContent = tx(db.hero.title);
  const desc = document.getElementById("hero-desc");
  if (desc) desc.textContent = tx(db.hero.description);
  const ratingEl = document.getElementById("hero-rating-value");
  if (ratingEl) ratingEl.textContent = db.hero.rating;
  const bookingsEl = document.getElementById("hero-bookings-value");
  if (bookingsEl) bookingsEl.textContent = db.hero.bookings;
  const teamBookings = document.getElementById("team-bookings");
  if (teamBookings) teamBookings.textContent = db.hero.bookings;
  const teamRating = document.getElementById("team-rating");
  if (teamRating) teamRating.textContent = db.hero.rating;

  const langShort = document.getElementById("lang-short");
  if (langShort) {
    const L = LANGS.find((l) => l.code === currentLang) || LANGS[0];
    langShort.textContent = L.short;
  }
  document.querySelectorAll("[data-lang]").forEach((btn) => {
    const code = btn.getAttribute("data-lang");
    const check = btn.querySelector(".lang-check");
    if (check) check.style.visibility = code === currentLang ? "visible" : "hidden";
  });

  renderTechnicians();
  renderTeamFaces();
  if (typeof renderAdminDb === "function") renderAdminDb();
}

function renderTechnicians() {
  const grid = document.getElementById("tech-grid");
  if (!grid) return;
  const list =
    activeFilter === "all"
      ? db.technicians
      : db.technicians.filter((x) => x.category === activeFilter);
  grid.innerHTML = list
    .map(
      (tech) => `
    <article class="tech-card">
      <div class="tech-card-img">
        <img src="${tech.image}" alt="${tech.name}" loading="lazy" width="420" height="360" />
        <span class="tech-cat">${t("cat." + tech.category)}</span>
      </div>
      <div class="tech-body">
        <div class="tech-top">
          <h3>${tech.name}</h3>
          <span class="tech-rating">
            <svg class="icon-sm star-fill" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
            ${Number(tech.rating).toFixed(1)}
          </span>
        </div>
        <p class="tech-role">${tx(tech.role)}</p>
        <p class="tech-loc">
          <svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
          ${tx(tech.location)}
        </p>
        <div class="tech-footer">
          <span>${tech.reviews} ${t("tech.reviews")}</span>
          <a href="#booking" class="tech-book">${t("tech.book")}</a>
        </div>
      </div>
    </article>`
    )
    .join("");
}

function renderTeamFaces() {
  const faces = document.getElementById("team-faces");
  if (!faces) return;
  faces.innerHTML = db.technicians
    .slice(0, 6)
    .map(
      (tech, i) => `
    <div class="team-face${i === 0 ? " featured" : ""}">
      <img src="${tech.image}" alt="${tech.name}" loading="lazy" width="220" height="260" />
      ${
        i === 0
          ? `<span class="team-crown"><svg class="icon-sm" viewBox="0 0 24 24" fill="currentColor"><path d="M2 20h20v2H2v-2zm2-8l3.5 2.5L12 6l4.5 8.5L20 12v6H4v-6z"/></svg></span>`
          : ""
      }
    </div>`
    )
    .join("");
}

function setLang(code) {
  currentLang = code;
  localStorage.setItem("zena-lang", code);
  document.documentElement.lang = code === "zh" ? "zh-CN" : code;
  applyI18n();
  closeLangMenu();
}

function toggleLangMenu() {
  const menu = document.getElementById("lang-menu");
  if (menu) menu.classList.toggle("open");
}

function closeLangMenu() {
  const menu = document.getElementById("lang-menu");
  if (menu) menu.classList.remove("open");
}

function toggleMobileNav() {
  const nav = document.getElementById("nav-mobile");
  if (nav) nav.classList.toggle("open");
}

function setFilter(cat) {
  activeFilter = cat;
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-filter") === cat);
  });
  renderTechnicians();
}

function adminLogin(e) {
  e.preventDefault();
  const pw = document.getElementById("admin-pw");
  const err = document.getElementById("admin-error");
  // Accept demo password client-side; production also sends Bearer to /api/content
  if (pw && pw.value === ADMIN_PASSWORD) {
    sessionStorage.setItem("zena-admin", "1");
    sessionStorage.setItem("zena-admin-pw", pw.value);
    showAdminEditor();
  } else if (err) {
    err.classList.add("show");
  }
}

function adminLogout() {
  sessionStorage.removeItem("zena-admin");
  sessionStorage.removeItem("zena-admin-pw");
  location.reload();
}

function showAdminEditor() {
  const login = document.getElementById("admin-login");
  const editor = document.getElementById("admin-editor");
  if (login) login.style.display = "none";
  if (editor) editor.style.display = "block";
  renderAdminDb();
}

function flashSaved() {
  const el = document.getElementById("db-toast");
  if (!el) return;
  el.classList.add("show");
  setTimeout(() => el.classList.remove("show"), 1600);
}

async function adminSaveDb() {
  const lang = currentLang;
  const get = (id) => (document.getElementById(id) || {}).value || "";
  if (!db.hero.badge) db.hero.badge = { en: "", zh: "", vi: "" };
  if (!db.hero.title) db.hero.title = { en: "", zh: "", vi: "" };
  if (!db.hero.description) db.hero.description = { en: "", zh: "", vi: "" };
  db.hero.badge[lang] = get("db-badge");
  db.hero.title[lang] = get("db-title");
  db.hero.description[lang] = get("db-desc");
  db.hero.rating = get("db-rating") || db.hero.rating;
  db.hero.bookings = get("db-bookings") || db.hero.bookings;

  document.querySelectorAll("[data-tech-id]").forEach((card) => {
    const id = card.getAttribute("data-tech-id");
    const tech = db.technicians.find((x) => x.id === id);
    if (!tech) return;
    tech.name = (card.querySelector("[name=name]") || {}).value || tech.name;
    tech.image = (card.querySelector("[name=image]") || {}).value || tech.image;
    tech.category = (card.querySelector("[name=category]") || {}).value || tech.category;
    tech.rating = Number((card.querySelector("[name=rating]") || {}).value) || tech.rating;
    tech.reviews = Number((card.querySelector("[name=reviews]") || {}).value) || tech.reviews;
    if (!tech.role) tech.role = { en: "", zh: "", vi: "" };
    if (!tech.location) tech.location = { en: "", zh: "", vi: "" };
    tech.role[lang] = (card.querySelector("[name=role]") || {}).value || tech.role[lang];
    tech.location[lang] = (card.querySelector("[name=location]") || {}).value || tech.location[lang];
  });

  const password = sessionStorage.getItem("zena-admin-pw") || ADMIN_PASSWORD;
  const result = await saveDb(db, password);
  db = result;
  flashSaved();
  updateDbSourceBadge();
  if (result.apiError) {
    console.warn("KV save fallback:", result.apiError);
    const badge = document.getElementById("db-source-badge");
    if (badge) badge.textContent = "local (API: " + result.apiError + ")";
  }
  applyI18n();
}

async function adminResetDb() {
  if (!confirm("Reset all data to defaults?")) return;
  const password = sessionStorage.getItem("zena-admin-pw") || ADMIN_PASSWORD;
  db = await resetDb(password);
  flashSaved();
  updateDbSourceBadge();
  applyI18n();
}

function updateDbSourceBadge() {
  const badge = document.getElementById("db-source-badge");
  if (!badge || !db) return;
  const src = db.source || "unknown";
  badge.textContent = src === "kv" ? "EdgeOne KV" : src === "local" ? "localStorage" : src;
  badge.className = "db-source-badge source-" + (src === "kv" ? "kv" : "local");
}

async function adminAddTech() {
  db.technicians.push({
    id: "t" + Date.now(),
    name: "New Therapist",
    image: "assets/placeholder-user.jpg",
    category: "massage",
    rating: 5,
    reviews: 0,
    role: { en: "", zh: "", vi: "" },
    location: { en: "", zh: "", vi: "" },
  });
  const password = sessionStorage.getItem("zena-admin-pw") || ADMIN_PASSWORD;
  db = await saveDb(db, password);
  renderAdminDb();
  updateDbSourceBadge();
}

async function adminRemoveTech(id) {
  if (!confirm("Remove this profile?")) return;
  db.technicians = db.technicians.filter((x) => x.id !== id);
  const password = sessionStorage.getItem("zena-admin-pw") || ADMIN_PASSWORD;
  db = await saveDb(db, password);
  renderAdminDb();
  updateDbSourceBadge();
  applyI18n();
}

function renderAdminDb() {
  updateDbSourceBadge();
  const stats = document.getElementById("db-stats");
  if (stats) {
    const key = (window.ZenaDB && window.ZenaDB.DB_KEY) || "zena_db_v1";
    stats.innerHTML = `
      <div class="db-stat"><strong>${db.technicians.length}</strong><span>${t("db.records")} · therapists</span></div>
      <div class="db-stat"><strong>1</strong><span>hero document</span></div>
      <div class="db-stat"><strong id="db-source-badge">${db.source || "—"}</strong><span>data source</span></div>
      <div class="db-stat"><strong>${db.updatedAt ? new Date(db.updatedAt).toLocaleString() : "—"}</strong><span>last updated</span></div>
    `;
  }

  const lang = currentLang;
  const badge = document.getElementById("db-badge");
  if (badge) badge.value = db.hero.badge[lang] || "";
  const title = document.getElementById("db-title");
  if (title) title.value = db.hero.title[lang] || "";
  const desc = document.getElementById("db-desc");
  if (desc) desc.value = db.hero.description[lang] || "";
  const rating = document.getElementById("db-rating");
  if (rating) rating.value = db.hero.rating || "";
  const bookings = document.getElementById("db-bookings");
  if (bookings) bookings.value = db.hero.bookings || "";

  const list = document.getElementById("db-tech-list");
  if (!list) return;
  list.innerHTML = db.technicians
    .map(
      (tech) => `
    <article class="db-card" data-tech-id="${tech.id}">
      <div class="db-card-head">
        <img src="${tech.image}" alt="" width="56" height="56" onerror="this.src='assets/placeholder-user.jpg'" />
        <div class="db-fields">
          <label>${t("db.name")}<input name="name" value="${escapeAttr(tech.name)}" /></label>
          <label>${t("db.image")}<input name="image" value="${escapeAttr(tech.image)}" /></label>
        </div>
      </div>
      <div class="db-row3">
        <label>${t("db.category")}
          <select name="category">
            ${["massage", "spa", "beauty", "therapy"]
              .map((c) => `<option value="${c}"${tech.category === c ? " selected" : ""}>${c}</option>`)
              .join("")}
          </select>
        </label>
        <label>${t("db.rating")}<input name="rating" type="number" step="0.1" min="0" max="5" value="${tech.rating}" /></label>
        <label>${t("db.reviews")}<input name="reviews" type="number" min="0" value="${tech.reviews}" /></label>
      </div>
      <div class="db-row2">
        <label>${t("db.empty")}<input name="role" value="${escapeAttr(tech.role[lang] || "")}" /></label>
        <label>${t("db.location")}<input name="location" value="${escapeAttr(tech.location[lang] || "")}" /></label>
      </div>
      <div class="db-card-actions">
        <button type="button" class="btn-danger" onclick="adminRemoveTech('${tech.id}')">${t("db.remove")}</button>
      </div>
    </article>`
    )
    .join("");
}

function escapeAttr(s) {
  return String(s || "")
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;");
}

document.addEventListener("DOMContentLoaded", async () => {
  db = await loadDb();
  document.documentElement.lang = currentLang === "zh" ? "zh-CN" : currentLang;
  applyI18n();
  updateDbSourceBadge();

  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  document.addEventListener("click", (e) => {
    const wrap = document.querySelector(".lang-wrap");
    if (wrap && !wrap.contains(e.target)) closeLangMenu();
  });

  if (document.getElementById("admin-login")) {
    if (sessionStorage.getItem("zena-admin") === "1") showAdminEditor();
  }

  const importInput = document.getElementById("db-import-file");
  if (importInput) {
    importInput.addEventListener("change", async () => {
      const file = importInput.files && importInput.files[0];
      if (!file) return;
      try {
        const data = await window.ZenaDB.importDbFile(file);
        const password = sessionStorage.getItem("zena-admin-pw") || ADMIN_PASSWORD;
        db = await saveDb(data, password);
        flashSaved();
        applyI18n();
        renderAdminDb();
      } catch {
        alert("Invalid JSON database file");
      }
      importInput.value = "";
    });
  }
});
