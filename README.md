# SysDash 🖥️

[English](#english) | [中文](#中文)

---

## English

### AI-Powered Terminal System Dashboard

A beautiful, real-time system monitoring dashboard for your terminal with AI-powered insights.

![AI-Powered](https://img.shields.io/badge/AI-Powered-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![Node](https://img.shields.io/badge/node-%3E%3D16-brightgreen)

### ✨ Features

- 📊 **Real-time Monitoring**: CPU, Memory, Disk, Network stats updated every second
- 📈 **Beautiful Visualizations**: Line charts, gauges, donuts, and tables
- 🤖 **AI Insights**: Intelligent analysis of system performance with actionable recommendations
- 🎨 **Terminal UI**: Elegant blessed-based interface that works in any terminal
- ⚡ **Lightweight**: Minimal resource footprint
- 🔄 **Live Updates**: No refresh needed, everything updates automatically

### 📸 Screenshot

```
┌─ CPU Usage (%) ────────┐  ┌─ Memory ─┐  ┌─ Network I/O ─┐
│                        │  │   65%    │  │   RX: 2.3MB   │
│    /\    /\           │  └──────────┘  │   TX: 1.1MB   │
│   /  \  /  \  /\      │  ┌─ Disk ───┐  └───────────────┘
│  /    \/    \/  \     │  │   42%    │
└────────────────────────┘  └──────────┘

┌─ Top Processes ────────────────────────────────────────┐
│ PID    Name              CPU      MEM      State       │
│ 1234   chrome            12.5%    512M     running     │
│ 5678   node              8.2%     256M     running     │
└────────────────────────────────────────────────────────┘

┌─ System Info ──────────┐  ┌─ 🤖 AI Insights ──────────┐
│ System: Ubuntu 22.04   │  │ ✅ OPTIMAL CPU: 35.2%     │
│ CPU: Intel Core i7     │  │ System running smoothly   │
│ Cores: 8 (4 physical)  │  │                           │
└────────────────────────┘  └───────────────────────────┘
```

### 🚀 Quick Start

#### Installation

```bash
# Clone the repository
git clone https://github.com/aihaowk/sys-dash.git
cd sys-dash

# Install dependencies
npm install

# Run
npm start
```

#### Global Installation

```bash
npm install -g sys-dash
sys-dash
```

### 🎮 Usage

```bash
# Start the dashboard
npm start

# Or if installed globally
sys-dash
```

**Keyboard Shortcuts:**
- `R` - Refresh AI insights
- `Q` or `ESC` or `Ctrl+C` - Quit

### 🤖 AI Features

SysDash uses intelligent algorithms to analyze your system performance:

- **CPU Analysis**: Detects high usage and identifies resource-hungry processes
- **Memory Monitoring**: Warns about memory pressure and suggests optimizations
- **Disk Health**: Alerts when disk space is running low
- **Smart Recommendations**: Provides actionable advice based on current system state

Press `R` anytime to get fresh AI insights!

### 📋 Requirements

- Node.js >= 16
- Linux, macOS, or Windows (with WSL)
- Terminal with 256 color support (most modern terminals)

### 🛠️ Tech Stack

- **blessed** - Terminal UI framework
- **blessed-contrib** - Dashboard widgets
- **systeminformation** - Cross-platform system stats
- **chalk** - Terminal colors

### 📝 License

MIT © aihaowk

### 🤝 Contributing

Contributions are welcome! Feel free to open issues or submit PRs.

---

## 中文

### AI驱动的终端系统仪表盘

一个漂亮的实时系统监控仪表盘，运行在终端中，带有AI智能分析功能。

### ✨ 特性

- 📊 **实时监控**: CPU、内存、磁盘、网络状态每秒更新
- 📈 **精美可视化**: 折线图、仪表盘、环形图和表格
- 🤖 **AI洞察**: 智能分析系统性能并提供可操作的建议
- 🎨 **终端界面**: 基于blessed的优雅界面，适用于任何终端
- ⚡ **轻量级**: 最小的资源占用
- 🔄 **实时更新**: 无需刷新，一切自动更新

### 🚀 快速开始

#### 安装

```bash
# 克隆仓库
git clone https://github.com/aihaowk/sys-dash.git
cd sys-dash

# 安装依赖
npm install

# 运行
npm start
```

#### 全局安装

```bash
npm install -g sys-dash
sys-dash
```

### 🎮 使用方法

```bash
# 启动仪表盘
npm start

# 或者如果全局安装了
sys-dash
```

**快捷键:**
- `R` - 刷新AI洞察
- `Q` 或 `ESC` 或 `Ctrl+C` - 退出

### 🤖 AI功能

SysDash使用智能算法分析您的系统性能：

- **CPU分析**: 检测高使用率并识别资源密集型进程
- **内存监控**: 警告内存压力并建议优化方案
- **磁盘健康**: 磁盘空间不足时发出警报
- **智能建议**: 根据当前系统状态提供可操作的建议

随时按 `R` 获取最新的AI洞察！

### 📋 系统要求

- Node.js >= 16
- Linux、macOS 或 Windows (需要WSL)
- 支持256色的终端 (大多数现代终端都支持)

### 🛠️ 技术栈

- **blessed** - 终端UI框架
- **blessed-contrib** - 仪表盘组件
- **systeminformation** - 跨平台系统统计
- **chalk** - 终端颜色

### 📝 许可证

MIT © aihaowk

### 🤝 贡献

欢迎贡献！随时提交issue或PR。

---

**Made with ❤️ and AI**
