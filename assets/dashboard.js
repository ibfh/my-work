// 视觉门槛：未解锁则回到入口页
if (!sessionStorage.getItem("jsir_auth")) {
  location.replace("index.html");
}

const TYPE_META = {
  script:    { label: "脚本",   icon: "📜", cls: "t-script" },
  installer: { label: "安装包", icon: "💿", cls: "t-installer" },
  archive:   { label: "压缩包", icon: "🗂️", cls: "t-archive" },
  code:      { label: "代码",   icon: "💻", cls: "t-code" },
};

const TYPES = ["all", "script", "installer", "archive", "code"];

const searchEl  = document.getElementById("search");
const chipsEl   = document.getElementById("chips");
const gridEl    = document.getElementById("grid");
const emptyEl   = document.getElementById("empty");
const quickEl   = document.getElementById("quick");
const statTotal = document.getElementById("stat-total");
const statTypes = document.getElementById("stat-types");
const statShown = document.getElementById("stat-shown");

let activeType = "all";

const norm = (s) => (s || "").toLowerCase();

// data.js 顶层 const 声明的变量不在 window 上，必须用裸名称 + typeof 守卫访问
function allResources() {
  return typeof RESOURCES === "undefined" ? [] : RESOURCES;
}
function allQuickLinks() {
  return typeof QUICK_LINKS === "undefined" ? [] : QUICK_LINKS;
}

function currentResults() {
  const words = norm(searchEl.value.trim()).split(/\s+/).filter(Boolean);
  return allResources().filter((r) => {
    if (activeType !== "all" && r.type !== activeType) return false;
    if (!words.length) return true;
    const hay = norm([r.name, r.desc, (r.tags || []).join(" "), (TYPE_META[r.type] || {}).label, r.type].join(" "));
    return words.every((w) => hay.includes(w));
  });
}

function renderChips() {
  const all = allResources();
  chipsEl.textContent = "";
  TYPES.forEach((t) => {
    const b = document.createElement("button");
    b.className = "chip" + (t === activeType ? " active" : "");
    b.textContent = t === "all"
      ? "全部 (" + all.length + ")"
      : TYPE_META[t].label + " (" + all.filter((r) => r.type === t).length + ")";
    b.addEventListener("click", () => { activeType = t; render(); });
    chipsEl.appendChild(b);
  });
}

function renderGrid(list) {
  gridEl.textContent = "";
  list.forEach((r) => {
    const meta = TYPE_META[r.type] || { label: r.type, icon: "📄", cls: "" };

    const card = document.createElement("article");
    card.className = "card";

    const head = document.createElement("div");
    head.className = "card-head";
    const badge = document.createElement("span");
    badge.className = "type-badge " + meta.cls;
    badge.textContent = meta.icon + " " + meta.label;
    head.appendChild(badge);
    if (r.size) {
      const size = document.createElement("span");
      size.className = "tag";
      size.textContent = r.size;
      head.appendChild(size);
    }
    card.appendChild(head);

    const title = document.createElement("h3");
    title.textContent = r.name;
    card.appendChild(title);

    const desc = document.createElement("p");
    desc.textContent = r.desc || "";
    card.appendChild(desc);

    if ((r.tags || []).length) {
      const tags = document.createElement("div");
      tags.className = "tags";
      r.tags.forEach((t) => {
        const tag = document.createElement("span");
        tag.className = "tag";
        tag.textContent = t;
        tags.appendChild(tag);
      });
      card.appendChild(tags);
    }

    const dl = document.createElement("a");
    dl.className = "dl";
    dl.textContent = "⬇ 下载";
    if (r.file) { dl.href = r.file; } else { dl.style.opacity = ".5"; dl.style.pointerEvents = "none"; }
    card.appendChild(dl);

    gridEl.appendChild(card);
  });
}

function renderQuick() {
  quickEl.textContent = "";
  allQuickLinks().forEach((q) => {
    const a = document.createElement("a");
    a.className = "quick";
    a.href = q.link || "#";

    const icon = document.createElement("span");
    icon.className = "q-icon";
    icon.textContent = q.icon || "🔧";

    const box = document.createElement("div");
    const h = document.createElement("h3");
    h.textContent = q.name;
    const p = document.createElement("p");
    p.textContent = q.desc || "";
    box.appendChild(h);
    box.appendChild(p);

    a.appendChild(icon);
    a.appendChild(box);
    quickEl.appendChild(a);
  });
}

function render() {
  const all = allResources();
  const list = currentResults();
  statTotal.textContent = all.length;
  statTypes.textContent = new Set(all.map((r) => r.type)).size;
  statShown.textContent = list.length;
  renderChips();
  renderGrid(list);
  renderQuick();
  emptyEl.hidden = list.length > 0;
}

searchEl.addEventListener("input", render);

document.getElementById("logout").addEventListener("click", () => {
  sessionStorage.removeItem("jsir_auth");
  location.href = "index.html";
});

render();