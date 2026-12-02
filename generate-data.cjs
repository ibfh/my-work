// 自动扫描 files/ 目录，生成 data.js 的资源列表
// 规则：
//   files/scripts    -> script    脚本
//   files/installers -> installer 安装包
//   files/archives   -> archive   压缩包
//   files/code       -> code      代码
// 已登记资源的名称/简介/标签会被保留，不会因为重新生成而丢失。
const fs = require("fs"), path = require("path");
const root = __dirname;
const dataPath = path.join(root, "data.js");

let old = { RESOURCES: [], QUICK_LINKS: [] };
try {
  const src = fs.readFileSync(dataPath, "utf8");
  const sandbox = {};
  new Function("window", src + "; window.RESOURCES = RESOURCES || []; window.QUICK_LINKS = QUICK_LINKS || [];")(sandbox);
  old.RESOURCES = sandbox.RESOURCES || [];
  old.QUICK_LINKS = sandbox.QUICK_LINKS || [];
} catch (e) { /* 首次运行时 data.js 可能不存在 */ }

const oldByFile = new Map(old.RESOURCES.map((r) => [String(r.file || "").replace(/\\/g, "/"), r]));

const TYPE_DIRS = [
  ["files/scripts", "script"],
  ["files/installers", "installer"],
  ["files/archives", "archive"],
  ["files/code", "code"],
];

function humanSize(bytes) {
  if (bytes < 1024) return bytes + " B";
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(0) + " KB";
  return (bytes / (1024 * 1024)).toFixed(1) + " MB";
}

const resources = [];
for (const pair of TYPE_DIRS) {
  const dir = pair[0], type = pair[1];
  const abs = path.join(root, dir);
  if (!fs.existsSync(abs)) continue;
  for (const name of fs.readdirSync(abs)) {
    const full = path.join(abs, name);
    if (!fs.statSync(full).isFile()) continue;
    if (/^readme\.(txt|md)$/i.test(name)) continue;
    const file = dir + "/" + name;
    const ext = path.extname(name).slice(1).toLowerCase();
    const base = path.basename(name, path.extname(name));
    const prev = oldByFile.get(file);
    resources.push({
      name: (prev && prev.name) || base,
      type: type,
      desc: (prev && prev.desc) || "资源文件，点击下载。",
      tags: (prev && prev.tags) || [ext || type],
      file: file,
      size: humanSize(fs.statSync(full).size),
    });
  }
}

const defaultQuick = [
  { icon: "📋", name: "任务面板", desc: "日常工作台（原面板）", link: "panel.html" },
  { icon: "🐙", name: "GitHub 主页", desc: "跳转到我的 GitHub", link: "https://github.com/" },
  { icon: "📦", name: "资源下载包", desc: "常用资源打包合集", link: "files/archives/sample-pack.zip" },
  { icon: "🛠️", name: "常用工具导航", desc: "收藏的在线工具", link: "#" },
  { icon: "📁", name: "全部资源目录", desc: "浏览 files 目录", link: "files/" },
];

const header =
  "// ============================================\n" +
  "// Jsir 资源清单\n" +
  "// 本文件由 generate-data.cjs 自动维护：\n" +
  "//   - 扫描 files/ 下四个文件夹生成资源列表\n" +
  "//   - 已登记资源的名称/简介/标签会保留\n" +
  "// 添加资源：把文件放进 files/ 对应文件夹，然后双击 同步.cmd\n" +
  "// ============================================\n\n";

let out = header;
out += "const RESOURCES = " + JSON.stringify(resources, null, 2) + ";\n\n";
out += "// 常用功能卡片\n";
out += "const QUICK_LINKS = " + JSON.stringify(old.QUICK_LINKS.length ? old.QUICK_LINKS : defaultQuick, null, 2) + ";\n";
fs.writeFileSync(dataPath, out);
console.log("资源条目已生成: " + resources.length + " 条");