// ============================================
// Jsir 资源清单 —— 在这里维护所有资源
//
// 添加资源步骤：
//   1. 把文件放进 files/ 对应文件夹（scripts / installers / archives / code）
//   2. 在 RESOURCES 数组里照格式加一条
//
// type 取值：script 脚本 | installer 安装包 | archive 压缩包 | code 代码
// ============================================

const RESOURCES = [
  {
    name: "【示例】Hello World 脚本",
    type: "script",
    desc: "最简单的 PowerShell 示例脚本，用来演示下载按钮。",
    tags: ["powershell", "示例"],
    file: "files/scripts/hello-world.ps1",
    size: "1 KB",
  },
  {
    name: "【示例】示例资源包",
    type: "archive",
    desc: "打包好的示例压缩包，演示压缩包下载。",
    tags: ["zip", "示例"],
    file: "files/archives/sample-pack.zip",
    size: "1 KB",
  },
  {
    name: "【示例】Python 入门脚本",
    type: "code",
    desc: "一个简单的 Python 示例文件，演示代码类资源。",
    tags: ["python", "示例"],
    file: "files/code/hello.py",
    size: "1 KB",
  },
  {
    name: "【示例】安装包占位说明",
    type: "installer",
    desc: "安装包示例卡片：把 .exe / .msi 放进 files/installers 后，修改本条目的 file 路径。",
    tags: ["安装包", "示例"],
    file: "files/installers/README.txt",
    size: "1 KB",
  },
];

// 常用功能卡片（可自行增删）
const QUICK_LINKS = [
  { icon: "📋", name: "任务面板", desc: "日常工作台（原面板）", link: "panel.html" },
  { icon: "🐙", name: "GitHub 主页", desc: "跳转到我的 GitHub", link: "https://github.com/" },
  { icon: "📦", name: "资源下载包", desc: "常用资源打包合集", link: "files/archives/sample-pack.zip" },
  { icon: "🛠️", name: "常用工具导航", desc: "收藏的在线工具", link: "#" },
  { icon: "📁", name: "全部资源目录", desc: "浏览 files 目录", link: "files/" },
];