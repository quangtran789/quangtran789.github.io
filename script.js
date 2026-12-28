// ===== 1. KINH NGHIỆM =====
// Mỗi phần tử: [thời gian, chức danh, công ty, mô tả]
// ===== KINH NGHIỆM =====
// Mỗi phần tử: [số, thời gian, chức danh, công ty, mô tả 1 câu, các nhãn]
const jobs = [
  [
    "3",
    "Aug 2026 – Dec 2026",
    "QA/QC Trainee",
    "Mebisoft",
    "Tested a contract system, an aquaculture SaaS platform and a CRM.",
    ["UAT", "API · Postman / Scalar", "Integration", "RBAC", "AI feature"],
  ],
  [
    "2",
    "May 2026 – Jul 2026",
    "QC Engineer Intern",
    "Rainscales Vietnam",
    "Tested computer vision in warehouses, kindergartens and oil depots.",
    ["Computer vision", "Ground Truth", "F1 · IoU", "Regression"],
  ],
  [
    "1",
    "Aug 2025 – Nov 2025",
    "QC Manual Intern",
    "Bewell Pharma JSC",
    "Tested a pharmacy e-commerce platform on web, mobile and admin.",
    ["End-to-end", "Web + Mobile", "Grab · Ahamove", "Asana"],
  ],
];

// Vẽ sau khi đã có danh sách dự án (để đếm số dự án của từng công ty)
function renderJobs() {
  document.getElementById("jobs").innerHTML = jobs
    .map(
      (j) => `
  <li class="job">
    <span class="num" aria-hidden="true">${j[0]}</span>
    <div class="when">${j[1]}</div>
    <div class="jcard">
      <h3>${j[2]}</h3>
      <div class="co">${j[3]}</div>
      <p>${j[4]}</p>
      <div class="jt">${j[5].map((t) => `<span>${t}</span>`).join("")}</div>
      ${projectLink(j[3])}
    </div>
  </li>
`,
    )
    .join("");
}

// Link "See N projects ↓": đếm dự án có "where" bắt đầu bằng tên công ty
function projectLink(company) {
  const key = company.split(" ")[0]; // "Rainscales Vietnam" -> "Rainscales"
  const n = projects.filter((p) => p.where.startsWith(key)).length;
  if (!n) return "";
  return `<a class="jlink" href="#projects" data-co="${key}">See ${n} project${n > 1 ? "s" : ""} ↓</a>`;
}

// ===== 2. DỰ ÁN =====
// Dùng object { tên: giá trị } cho dễ đọc
const projects = [
  {
    cat: "work",
    main: true,
    where: "Mebisoft · 2026",
    title: "Document & Contract Management System",
    stats: [
      ["22", "business flows"],
      ["30+", "metadata fields"],
    ],
    desc: "Enterprise system that digitizes the contract lifecycle for a legal team, integrated with MISA eSign and SharePoint.",
    points: [
      "Wrote UAT business test cases for 22 core flows: drafting from templates, review, approval, e-signing or paper signing, and archiving.",
      "Wrote and ran test cases for documents, contracts, workflow setup, metadata and role-based access.",
      "Ran integration tests for MISA eSign signing and SharePoint file sync.",
      "Helped design 30+ contract metadata fields and required-field rules.",
      "Tested REST APIs with Scalar: CRUD, validation, status codes, JSON and authorization.",
      "Checked the AI contract proofreading feature against expected business results.",
    ],
    tags: ["UAT", "Integration", "API · Scalar", "RBAC", "AI feature"],
  },

  {
    cat: "work",
    where: "Mebisoft · 2026",
    title: "Aquaculture AIoT SaaS Platform",
    desc: "Mobile app and web portal for smart shrimp farm management.",
    points: [
      "Read the SRS for Registration, Login, OTP password reset, User Profile, Account & Authorization, and Farm (Zone) Management to prepare API tests.",
      "Built API test suites with Postman and Swagger for account and zone endpoints: validation, business rules and error handling.",
    ],
    tags: ["API testing", "Postman", "Swagger", "SRS review"],
  },

  {
    cat: "work",
    where: "Mebisoft · 2026",
    title: "CRM System",
    desc: "Joined in the final phase to help make the system stable before release.",
    points: [
      "Learned the existing system fast by reading the SRS.",
      "Tested departments, roles, employees, Account and Contact modules, including their APIs.",
      "Ran regression and smoke tests on bug fixes.",
      "Checked AI recommendations for relevance to account data.",
    ],
    tags: ["Regression", "Smoke", "API", "AI feature"],
  },

  {
    cat: "work",
    main: true,
    where: "Rainscales Vietnam · 2026",
    title: "AI Video Analytics System",
    stats: [["3", "test sites"]],
    desc: "Computer vision system that detects objects and events from camera footage.",
    points: [
      "Tested computer vision features in warehouses, kindergartens and oil depots.",
      "Prepared Ground Truth as expected results: JSON outputs, bounding boxes and evidence videos.",
      "Reported false positives and missed detections as defects.",
      "Measured quality with Confusion Matrix, Precision, Recall, F1-score and IoU.",
      "Ran regression tests after each detection rule update.",
    ],
    tags: ["Computer vision", "AI testing", "Ground Truth", "Regression"],
  },

  {
    cat: "work",
    where: "Bewell Pharma JSC · 2025",
    title: "Pharmacy E-commerce Platform",
    stats: [
      ["3", "apps tested"],
      ["2", "delivery partners"],
    ],
    desc: "Customer web, mobile app and admin portal for an online pharmacy.",
    points: [
      "Tested the full purchase journey: account, browsing, ordering, payment and order processing.",
      "Tested basic order processing with delivery partners Grab and Ahamove.",
      "Checked that orders, stock and sales showed correctly in the admin portal.",
      "Designed test cases covering the customer journey, chat box and user management.",
      "Reported and tracked bugs in Asana; ran regression after fixes.",
    ],
    tags: ["End-to-end", "Web + Mobile", "Asana", "Grab · Ahamove"],
  },

  {
    cat: "auto",
    main: true,
    wip: true, // dự án đang làm: hiện nhãn "In progress" + link xuống Sample work
    where: "Personal project · 2026",
    title: "OrangeHRM Test Automation – Playwright",
    stats: [
      ["86", "tests"],
      ["3", "real bugs"],
    ],
    desc: "UI and API test automation for OrangeHRM, an open-source HR system, running in Docker.",
    points: [
      "Wrote 86 automated tests for Login, Logout, Dashboard and PIM: 32 for Add Employee and 22 for Employee List (search, filters, delete, sort, pagination).",
      "Found 3 real bugs, reported them in GitHub Issues and marked them with test.fail() so the suite stays green until they are fixed.",
      "Used Page Object Model, custom fixtures and data-driven tests.",
      "Logged in once with storageState; used the API to create and clean up test data.",
      "Tests run on GitHub Actions on every push, and the HTML report is published to GitHub Pages.",
    ],
    tags: ["Playwright", "TypeScript", "API", "Docker", "GitHub Actions"],
    links: [
      [
        "Repo",
        "https://github.com/quangtran789/orangehrm-playwright-automation",
      ],
      [
        "Live test report",
        "https://quangtran789.github.io/orangehrm-playwright-automation/",
      ],
    ],
  },

  {
    cat: "auto",
    where: "Personal project · 2025",
    title: "Automation Testing Framework – E-commerce",
    stats: [["20", "UI tests"]],
    desc: "UI automation for an e-commerce website (a bakery shop).",
    points: [
      "Wrote 20 Selenium WebDriver (Node.js) tests for login, register, logout, product listing and add to cart.",
      "Organized reusable tests with Mocha & Chai; used XPath and CSS selectors.",
      "Made HTML reports with Mochawesome.",
    ],
    tags: ["Selenium", "Mocha/Chai", "JavaScript"],
    links: [["Repo", "https://github.com/quangtran789/selenium-nodejs-test"]],
  },

  {
    cat: "study",
    where: "Internship project · Quoc Bao Software · 2024",
    title: "Supermarket Mobile App – Full-stack Developer & Tester",
    stats: [["8", "languages"]],
    desc: "Built and tested on my own, with guidance from my supervisor.",
    points: [
      "Designed the UI in Figma, then built the Flutter app and a Node.js / Express / MongoDB API with JWT login.",
      "User side: register, login, search, cart with discount codes, delivery address, dark mode and 8 languages.",
      "Admin side: manage products, categories, discount codes and orders.",
      "Tested core flows on both sides, including switching between languages.",
    ],
    tags: ["Full-stack", "Mobile testing", "Postman", "Multi-language"],
    links: [
      [
        "Frontend",
        "https://github.com/quangtran789/super_market-Flutter_frontend-",
      ],
      ["Backend", "https://github.com/quangtran789/super_market"],
    ],
  },
];

renderJobs();

// Bấm "See projects": về bộ lọc All và làm nháy viền các thẻ của công ty đó
document.getElementById("jobs").addEventListener("click", (e) => {
  const a = e.target.closest(".jlink");
  if (!a) return;
  const key = a.dataset.co;
  const all = document.querySelector('#pf button[data-f="all"]');
  if (all) all.click();
  setTimeout(() => {
    document.querySelectorAll("#pjs .pj").forEach((card) => {
      const w = card.querySelector(".where");
      if (w && w.textContent.startsWith(key)) {
        card.classList.remove("flash");
        void card.offsetWidth; // khởi động lại hiệu ứng
        card.classList.add("flash");
      }
    });
  }, 450);
});

// ===== DỰ ÁN: nút lọc =====
const pjEl = document.getElementById("pjs");
const pf = document.getElementById("pf");
const filters = [
  ["all", "All"],
  ["work", "Work"],
  ["auto", "Automation"],
  ["study", "Internship"],
];

pf.innerHTML = filters
  .map(([key, name]) => {
    const count =
      key === "all"
        ? projects.length
        : projects.filter((p) => p.cat === key).length;
    return `<button type="button" data-f="${key}" aria-pressed="${key === "all"}">${name}<small>${count}</small></button>`;
  })
  .join("");

// ===== DỰ ÁN: thẻ =====
pjEl.innerHTML =
  projects
    .map((p) => {
      // Điện thoại: chỉ hiện 1 ý đầu cho thẻ gọn, phần còn lại nằm trong "+ more"
      const k = matchMedia("(max-width: 640px)").matches ? 1 : 3;
      const top = p.points.slice(0, k);
      const more = p.points.slice(k);
      return `
  <article class="pj ${p.main ? "main" : ""}" data-cat="${p.cat}">
    <div class="top">
      <span class="where">${p.where}</span>
      <span class="bdg">
        ${p.wip ? '<span class="badge wipb">In progress</span>' : ""}
        ${p.main ? '<span class="badge">Highlight</span>' : ""}
      </span>
    </div>
    <h3>${p.title}</h3>
    ${
      p.stats
        ? `<div class="pstats">${p.stats.map((s) => `<span><b>${s[0]}</b>${s[1]}</span>`).join("")}</div>`
        : ""
    }
    <p class="desc">${p.desc}</p>
    <ul>${top.map((x) => `<li>${x}</li>`).join("")}</ul>
    ${
      more.length
        ? `<details><summary>+ ${more.length} more</summary>
      <ul>${more.map((x) => `<li>${x}</li>`).join("")}</ul></details>`
        : ""
    }
    ${
      p.links || p.wip
        ? `<div class="plinks">
        ${(p.links || []).map((l) => `<a href="${l[1]}">${l[0]} on GitHub →</a>`).join("")}
        ${p.wip ? '<a href="#samples">Test report &amp; bugs →</a>' : ""}
      </div>`
        : ""
    }
    <div class="chips">${p.tags.map((t) => `<span>${t}</span>`).join("")}</div>
  </article>`;
    })
    .join("") + nextCard();

// Thẻ "Next on my list": những việc tôi định làm tiếp (đổi nội dung ở đây)
function nextCard() {
  const next = [
    [
      "Admin – User Management",
      "Add tests for creating, editing and searching system users",
    ],
    ["Run on Firefox", "Run the same Playwright suite on a second browser"],
    [
      "Test this portfolio",
      "Playwright tests for this site, run by GitHub Actions",
    ],
  ];
  return `
  <article class="pj nextpj" data-cat="next">
    <div class="np-in">
      <svg class="np-ic" viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="25" fill="#fffaf0" stroke="#13324d" stroke-width="3"/><circle cx="30" cy="30" r="19" fill="none" stroke="#9fcfd0" stroke-width="2" stroke-dasharray="2 4"/><path class="needle" d="M30 10 L35 30 L30 50 L25 30 Z" fill="#13324d"/><path class="needle" d="M30 10 L35 30 L25 30 Z" fill="#d8392b"/><circle cx="30" cy="30" r="3" fill="#f7c65c" stroke="#13324d" stroke-width="1.5"/></svg>
      <span class="np-k">Next on my list</span>
      <h3>Coming soon</h3>
      <ul class="np-list">${next.map((n) => `<li><b>${n[0]}</b><span>${n[1]}</span></li>`).join("")}</ul>
      <a class="np-link" href="https://github.com/quangtran789">Follow along on GitHub →</a>
    </div>
  </article>`;
}

// ===== DỰ ÁN: bấm nút lọc =====
pf.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;
  const f = btn.dataset.f;
  pf.querySelectorAll("button").forEach((b) =>
    b.setAttribute("aria-pressed", b === btn),
  );
  pjEl.querySelectorAll(".pj").forEach((card) => {
    card.hidden = f !== "all" && card.dataset.cat !== f;
  });
});

// ===== 3. KỸ NĂNG =====
// ===== KỸ NĂNG =====
// Mỗi nhóm: tên, màu, icon (SVG nhỏ), danh sách nhãn
const skills = [
  {
    name: "Testing",
    color: "#f7c65c",
    icon: '<path d="M4 6h10M4 12h10M4 18h10"/><path d="M17 5l2 2 3-3M17 11l2 2 3-3"/>',
    items: [
      "Requirement analysis",
      "Test case design",
      "Functional",
      "Integration",
      "Regression",
      "Smoke",
      "End-to-end",
      "UAT",
      "Exploratory",
      "Cross-browser",
      "Mobile testing",
      "Defect reporting",
    ],
  },

  {
    name: "AI testing",
    color: "#5ec2bf",
    icon: '<circle cx="12" cy="12" r="3"/><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/>',
    items: [
      "Computer vision",
      "Ground Truth",
      "AI detection validation",
      "Confusion Matrix",
      "Precision / Recall",
      "F1-score",
      "IoU",
    ],
  },

  {
    name: "API testing",
    color: "#ef8a2b",
    icon: '<path d="M8 6l-6 6 6 6M16 6l6 6-6 6"/>',
    items: [
      "Postman",
      "Scalar",
      "Swagger",
      "RESTful APIs",
      "Auth / permissions",
      "Status codes",
      "JSON checks",
    ],
  },

  {
    name: "Automation (basic)",
    color: "#d8392b",
    white: true,
    icon: '<rect x="4" y="7" width="16" height="12" rx="3"/><path d="M12 7V3M9 13h.01M15 13h.01"/>',
    items: [
      "Playwright",
      "TypeScript",
      "Selenium WebDriver",
      "JavaScript",
      "Mocha / Chai",
    ],
  },

  {
    name: "Tools",
    color: "#9fcfd0",
    icon: '<path d="M14 6a4 4 0 0 0-5 5l-6 6 3 3 6-6a4 4 0 0 0 5-5l-3 3-3-3z"/>',
    items: [
      "Jira",
      "Asana",
      "Trello",
      "Git / GitHub",
      "Figma",
      "Browser DevTools",
      "ChatGPT",
      "Claude",
    ],
  },

  {
    name: "Code & method",
    color: "#f3a86a",
    icon: '<path d="M4 4h16v16H4z"/><path d="M8 9l3 3-3 3M13 15h3"/>',
    items: [
      "JavaScript",
      "Java",
      "C#",
      "Dart",
      "MySQL (basic)",
      "Agile / Scrum",
      "SDLC",
      "STLC",
    ],
  },
];

document.getElementById("sk").innerHTML = skills
  .map(
    (s) => `
  <div class="skc">
    <div class="skh" style="background:${s.color}; color:${s.white ? "#fff" : "#13324d"}">
      <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor"
           stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${s.icon}</svg>
      <h3>${s.name}</h3>
    </div>
    <div class="tags">${s.items.map((x) => `<span>${x}</span>`).join("")}</div>
  </div>
`,
  )
  .join("");
// ===== BẢN ĐỒ: các điểm dừng =====
// f = vị trí trên đường: 0 là đầu đường, 1 là cuối đường (đỉnh núi)
const stops = [
  {
    f: 0,
    n: "",
    label: "Start",
    title: "HUFLIT University",
    date: "2021 – 2025",
    points: [
      "Bachelor of Information Technology.",
      "Internship project at Quoc Bao Software: built (full-stack) and tested a Supermarket mobile app.",
    ],
  },

  {
    f: 0.2,
    n: "1",
    label: "Bewell Pharma",
    title: "QC Manual Intern · Bewell Pharma",
    date: "Aug 2025 – Nov 2025",
    points: [
      "Tested a pharmacy e-commerce platform: customer web, mobile app and admin portal.",
      "Tested the full purchase journey, including delivery via Grab and Ahamove.",
      "Reported bugs in Asana and ran regression after fixes.",
    ],
  },

  {
    f: 0.45,
    n: "2",
    label: "Rainscales",
    title: "QC Engineer Intern · Rainscales Vietnam",
    date: "May 2026 – Jul 2026",
    points: [
      "Tested a computer vision system in warehouses, kindergartens and oil depots.",
      "Prepared Ground Truth and measured Precision, Recall, F1-score and IoU.",
      "Ran regression tests after each detection rule update.",
    ],
  },

  {
    f: 0.72,
    n: "3",
    label: "Mebisoft",
    title: "QA/QC Trainee · Mebisoft",
    date: "Aug 2026 – Dec 2026",
    points: [
      "Contract system: UAT test cases for 22 business flows, MISA eSign and SharePoint integration, API tests.",
      "Aquaculture SaaS: read the SRS and tested APIs with Postman and Swagger.",
      "CRM: regression and smoke tests before release.",
    ],
  },

  {
    f: 1,
    n: "",
    label: "Next stop",
    now: true,
    title: "Next stop: a QA/QC role",
    date: "2027",
    points: [
      "Looking for a QA/QC or Tester role in Ho Chi Minh City.",
      "Learning test automation with Playwright: a personal OrangeHRM project with UI and API tests.",
      "Long-term: keep growing into automation and senior QA. The road goes on.",
    ],
    link: "https://github.com/quangtran789/orangehrm-playwright-automation",
  },
];

const road = document.getElementById("road");
const group = document.getElementById("stops");
const pop = document.getElementById("pop");
const svg = document.querySelector(".map");
const hero = document.querySelector(".hero");
const total = road.getTotalLength(); // tổng chiều dài con đường

// 1. Vẽ từng điểm dừng
group.innerHTML = stops
  .map((s, i) => {
    const pt = road.getPointAtLength(total * s.f); // tọa độ (x, y) tại vị trí f
    const big = s.n !== ""; // có số thì vẽ vòng to
    const ly = i % 2 ? pt.y + 52 : pt.y - 40; // nhãn xen kẽ trên/dưới cho đỡ chồng
    const w = s.label.length * 8.6 + 26; // độ rộng nhãn theo số chữ

    return `
    <g class="stop" data-i="${i}" tabindex="0" role="button">
      ${
        big
          ? `<circle class="ring" cx="${pt.x}" cy="${pt.y}" r="27" fill="#13324d" stroke="#fff" stroke-width="5"/>
           <text x="${pt.x}" y="${pt.y + 9}" text-anchor="middle" font-size="25" font-weight="700" fill="#fff">${s.n}</text>`
          : `<circle class="ring" cx="${pt.x}" cy="${pt.y}" r="13" fill="#fff" stroke="#13324d" stroke-width="5"/>`
      }
      <rect x="${pt.x - w / 2}" y="${ly - 20}" width="${w}" height="30" rx="8"
            fill="${s.now ? "#13324d" : "#fff"}" stroke="#13324d" stroke-width="3"/>
      <text x="${pt.x}" y="${ly + 1}" text-anchor="middle" font-size="16" font-weight="700"
            fill="${s.now ? "#fff" : "#13324d"}">${s.label}</text>
    </g>`;
  })
  .join("");

// 2. Hiện thẻ thông tin của điểm thứ i
let current = 3;
function show(i) {
  current = i;
  const s = stops[i];
  pop.innerHTML = `
    <button type="button" id="close" aria-label="Close">×</button>
    <h3>${s.title}</h3>
    <div class="d">${s.date}${s.now ? " · <b>Open to work</b>" : ""}</div>
        <ul>${s.points.map((x) => `<li>${x}</li>`).join("")}</ul>
    ${s.link ? `<p class="plink"><a href="${s.link}">See my Playwright project on GitHub →</a></p>` : ""}`;
  pop.style.display = "block";
  place();
  document.getElementById("close").onclick = () => (pop.style.display = "none");
}

// 3. Đặt thẻ ngay phía trên điểm dừng
function place() {
  if (innerWidth <= 860) {
    pop.style.left = "";
    pop.style.top = "";
    return;
  } // điện thoại: thẻ nằm dưới bản đồ
  const pt = road.getPointAtLength(total * stops[current].f);
  const h = hero.getBoundingClientRect();
  const m = svg.getScreenCTM(); // ma trận đổi tọa độ SVG sang tọa độ màn hình
  const x = m.a * pt.x + m.e - h.left; // vị trí x so với khung hero
  const y = m.d * pt.y + m.f - h.top; // vị trí y so với khung hero
  const pw = pop.offsetWidth,
    ph = pop.offsetHeight;

  let left = Math.min(Math.max(16, x - pw / 2), h.width - pw - 16); // không tràn ra 2 bên
  let top = y - ph - 46; // phía trên điểm
  if (top < 16) {
    left = Math.max(16, x - pw - 46);
    top = Math.max(16, y - ph / 2);
  } // hết chỗ thì sang trái
  // Nếu thẻ đè lên vùng chữ giới thiệu thì đẩy sang phải
  const ir = document.querySelector(".intro").getBoundingClientRect();
  const minLeft = ir.right - h.left + 20;
  if (left < minLeft && top < ir.bottom - h.top)
    left = Math.min(minLeft, h.width - pw - 16);
  pop.style.left = left + "px";
  pop.style.top = top + "px";
}

// 4. Bắt sự kiện click và Enter (cho người dùng bàn phím)
group.addEventListener("click", (e) => {
  const stop = e.target.closest(".stop");
  if (stop) show(Number(stop.dataset.i));
});
group.addEventListener("keydown", (e) => {
  const stop = e.target.closest(".stop");
  if (stop && (e.key === "Enter" || e.key === " ")) {
    e.preventDefault();
    show(Number(stop.dataset.i));
  }
});
addEventListener("resize", place); // đổi kích thước cửa sổ thì đặt lại thẻ

show(3); // mở sẵn thẻ Mebisoft

// ===== TRANG TRÍ: cây, nhà, hải đăng =====
// Mỗi hàm nhận vị trí (x, y) và trả về một đoạn SVG

// Cây thông: 2 tầng tam giác + thân
const tree = (x, y, size) => `
  <g transform="translate(${x} ${y}) scale(${size})">
    <rect x="-3" y="0" width="6" height="16" fill="#13324d"/>
    <path d="M0 -46 L16 -14 H8 L20 4 H-20 L-8 -14 H-16 Z" fill="#13324d"/>
  </g>`;

// Cây tròn: thân + tán tròn + một nửa tán tô bóng
const ballTree = (x, y, color) => `
  <g>
    <rect x="${x - 3}" y="${y}" width="6" height="22" fill="#13324d"/>
    <circle cx="${x}" cy="${y - 6}" r="18" fill="${color}"/>
    <path d="M${x} ${y - 24} a18 18 0 0 1 0 36 z" fill="#13324d" opacity=".18"/>
  </g>`;

// Ngôi nhà: thân trắng + mái + cửa
const house = (x, y, roof) => `
  <g transform="translate(${x} ${y})">
    <rect x="-18" y="-20" width="36" height="28" fill="#fff"/>
    <path d="M-24 -18 L0 -40 L24 -18 Z" fill="${roof}"/>
    <rect x="-6" y="-8" width="12" height="16" fill="#13324d"/>
  </g>`;

// Hải đăng: thân trắng sọc đỏ + đèn + mái
const lighthouse = (x, y) => `
  <g transform="translate(${x} ${y})">
    <path d="M-14 0 L14 0 L9 -70 L-9 -70 Z" fill="#fff"/>
    <path d="M-12 -18 h24 v12 h-24 z M-10 -46 h20 v12 h-20 z" fill="#d8392b"/>
    <rect x="-12" y="-82" width="24" height="14" fill="#13324d"/>
    <rect x="-7" y="-79" width="14" height="8" fill="#f7c65c"/>
    <path d="M-14 -82 L0 -96 L14 -82 Z" fill="#d8392b"/>
  </g>`;

// Tia sáng hải đăng: vệt vàng nhạt mờ dần sang trái
const beam = () => `
  <defs><linearGradient id="beamG" x1="1" x2="0"><stop offset="0" stop-color="#fff3c4" stop-opacity=".95"/><stop offset="1" stop-color="#fff3c4" stop-opacity="0"/></linearGradient></defs>
  <path d="M1124 509 L900 548 L930 604 Z" fill="url(#beamG)"/>`;

// Bến Bug Harbor: cầu gỗ, lan can, cột đèn, biển tên (bến trống vì thuyền Q đã ra khơi)
const harbor = () =>
  `<g stroke-linejoin="round" stroke-linecap="round"><rect x="797" y="623" width="6" height="12" rx="2" fill="#7a4a24" stroke="#13324d" stroke-width="2"/><path d="M790 635q3-2.5 6 0M804 635q3-2.5 6 0" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/><rect x="833" y="623" width="6" height="12" rx="2" fill="#7a4a24" stroke="#13324d" stroke-width="2"/><path d="M826 635q3-2.5 6 0M840 635q3-2.5 6 0" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/><rect x="869" y="623" width="6" height="12" rx="2" fill="#7a4a24" stroke="#13324d" stroke-width="2"/><path d="M862 635q3-2.5 6 0M876 635q3-2.5 6 0" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/><rect x="893" y="623" width="6" height="12" rx="2" fill="#7a4a24" stroke="#13324d" stroke-width="2"/><path d="M886 635q3-2.5 6 0M900 635q3-2.5 6 0" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/><rect x="792" y="617" width="13" height="7" rx="1.5" fill="#c98a4a" stroke="#13324d" stroke-width="2"/><rect x="806" y="617" width="13" height="7" rx="1.5" fill="#d9a066" stroke="#13324d" stroke-width="2"/><rect x="820" y="617" width="13" height="7" rx="1.5" fill="#c98a4a" stroke="#13324d" stroke-width="2"/><rect x="834" y="617" width="13" height="7" rx="1.5" fill="#d9a066" stroke="#13324d" stroke-width="2"/><rect x="848" y="617" width="13" height="7" rx="1.5" fill="#c98a4a" stroke="#13324d" stroke-width="2"/><rect x="862" y="617" width="13" height="7" rx="1.5" fill="#d9a066" stroke="#13324d" stroke-width="2"/><rect x="876" y="617" width="13" height="7" rx="1.5" fill="#c98a4a" stroke="#13324d" stroke-width="2"/><rect x="890" y="617" width="13" height="7" rx="1.5" fill="#d9a066" stroke="#13324d" stroke-width="2"/><path d="M796 617V603M846 617V603M896 617V603M796 606H896" fill="none" stroke="#13324d" stroke-width="2.5"/><path d="M896 603V588" stroke="#13324d" stroke-width="3"/><rect x="890" y="580" width="12" height="10" rx="2" fill="#f7c65c" stroke="#13324d" stroke-width="2"/><path d="M888 580h16l-8-6z" fill="#d8392b" stroke="#13324d" stroke-width="2"/><path d="M808 617V592" stroke="#13324d" stroke-width="3"/><rect x="762" y="573" width="92" height="21" rx="4" fill="#fffaf0" stroke="#13324d" stroke-width="2.5"/><text x="808" y="588" text-anchor="middle" font-family="Outfit,sans-serif" font-weight="800" font-size="10.5" letter-spacing=".4" fill="#13324d">BUG HARBOR</text><path d="M893 626q3 4 6 0" fill="none" stroke="#13324d" stroke-width="1.6"/></g>`;

document.getElementById("deco").innerHTML = [
  tree(60, 470, 0.9),
  tree(300, 470, 0.8),
  tree(745, 430, 0.7),
  ballTree(160, 490, "#2f9c9a"),
  ballTree(690, 460, "#d8392b"),
  ballTree(965, 548, "#2f9c9a"),
  house(420, 470, "#d8392b"),
  house(470, 476, "#13324d"),
  house(1060, 520, "#d8392b"),
  beam(),
  harbor(),
  lighthouse(1130, 585),
].join("");

// ===== ẢNH "YOU ARE HERE" =====
// Đặt ở 86% con đường: sau Mebisoft, trên đường tới đỉnh núi
const me = road.getPointAtLength(total * 0.86);
group.insertAdjacentHTML(
  "beforeend",
  `
  <g style="pointer-events:none" transform="translate(${me.x} ${me.y - 6})">
    <circle r="36" fill="#d8392b"/>
    <circle r="32" fill="#fff"/>
    <image href="images/me.jpg" x="-30" y="-30" width="60" height="60" clip-path="url(#avatarClip)"/>
       <rect x="-44" y="40" width="88" height="26" rx="13" fill="#d8392b"/>
    <text y="58" text-anchor="middle" font-size="15" font-weight="700" fill="#fff">I'm here</text>
  </g>`,
);
// ===== MENU: tô sáng mục đang xem =====
const navLinks = document.querySelectorAll(".links a:not(.cta)");

const watcher = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((a) =>
          a.classList.toggle(
            "active",
            a.getAttribute("href") === "#" + entry.target.id,
          ),
        );
      }
    });
  },
  { rootMargin: "-40% 0px -55% 0px" },
); // chỉ tính khi phần đó nằm ở giữa màn hình

["top", "experience", "projects", "skills"].forEach((id) => {
  const sec = document.getElementById(id);
  if (sec) watcher.observe(sec);
});
// ===== NÚT COPY EMAIL =====
const copyBtn = document.getElementById("copyEmail");
copyBtn.addEventListener("click", async () => {
  const label = copyBtn.querySelector("span");
  try {
    await navigator.clipboard.writeText("quangvutran61@gmail.com");
    label.textContent = "Copied!";
  } catch (err) {
    label.textContent = "quangvutran61@gmail.com"; // không copy được thì hiện email ra
  }
  setTimeout(() => (label.textContent = "Copy email"), 2000); // 2 giây sau trả lại chữ cũ
});
// Sea scene: zoom in on phones
const seaSvg = document.querySelector(".sea svg");
function fitSea() {
  seaSvg.setAttribute(
    "viewBox",
    innerWidth <= 640 ? "335 0 405 220" : "0 0 1200 220",
  );
}
fitSea();
addEventListener("resize", fitSea);
// Sample work: tab chính, chọn bug, chọn module test case
document.querySelectorAll(".tsel button").forEach((b) =>
  b.addEventListener("click", () => {
    document.querySelectorAll(".tsel button").forEach((x) => {
      const on = x === b;
      x.setAttribute("aria-pressed", on);
      document.getElementById(x.dataset.t).hidden = !on;
    });
  }),
);
document.querySelectorAll(".bsel:not(.tsel) button").forEach((b) =>
  b.addEventListener("click", () => {
    document.querySelectorAll(".bsel:not(.tsel) button").forEach((x) => {
      const on = x === b;
      x.setAttribute("aria-pressed", on);
      document.getElementById(x.dataset.b).hidden = !on;
    });
  }),
);
document.querySelectorAll(".stabs button").forEach((b) =>
  b.addEventListener("click", () => {
    document.querySelectorAll(".stabs button").forEach((x) => {
      const on = x === b;
      x.setAttribute("aria-selected", on);
      document.getElementById("p-" + x.dataset.p).hidden = !on;
    });
  }),
);
