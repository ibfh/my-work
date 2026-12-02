// ============================================
// Jsir 资源清单
// 本文件由 generate-data.cjs 自动维护：
//   - 扫描 files/ 下四个文件夹生成资源列表
//   - 已登记资源的名称/简介/标签会保留
// 添加资源：把文件放进 files/ 对应文件夹，然后双击 同步.cmd
// ============================================

const RESOURCES = [
  {
    "name": "【示例】Hello World 脚本",
    "type": "script",
    "desc": "最简单的 PowerShell 示例脚本，用来演示下载按钮。",
    "tags": [
      "powershell",
      "示例"
    ],
    "file": "files/scripts/hello-world.ps1",
    "size": "29 B"
  },
  {
    "name": "【示例】示例资源包",
    "type": "archive",
    "desc": "打包好的示例压缩包，演示压缩包下载。",
    "tags": [
      "zip",
      "示例"
    ],
    "file": "files/archives/sample-pack.zip",
    "size": "159 B"
  },
  {
    "name": "test",
    "type": "archive",
    "desc": "资源文件，点击下载。",
    "tags": [
      "zip"
    ],
    "file": "files/archives/test.zip",
    "size": "164 B"
  },
  {
    "name": "【示例】Python 入门脚本",
    "type": "code",
    "desc": "一个简单的 Python 示例文件，演示代码类资源。",
    "tags": [
      "python",
      "示例"
    ],
    "file": "files/code/hello.py",
    "size": "25 B"
  }
];

// 常用功能卡片
const QUICK_LINKS = [
  {
    "icon": "📋",
    "name": "任务面板",
    "desc": "日常工作台（原面板）",
    "link": "panel.html"
  },
  {
    "icon": "🐙",
    "name": "GitHub 主页",
    "desc": "跳转到我的 GitHub",
    "link": "https://github.com/"
  },
  {
    "icon": "📦",
    "name": "资源下载包",
    "desc": "常用资源打包合集",
    "link": "files/archives/sample-pack.zip"
  },
  {
    "icon": "🛠️",
    "name": "常用工具导航",
    "desc": "收藏的在线工具",
    "link": "#"
  },
  {
    "icon": "📁",
    "name": "全部资源目录",
    "desc": "浏览 files 目录",
    "link": "files/"
  }
];
