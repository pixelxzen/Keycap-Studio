<div align="center">
  <img src="./public/logo.svg" alt="Keycap Studio Logo" width="120" height="120" />

  # Keycap Studio
  **参数化键帽设计工具 / Parametric Design Tool**

  <p align="center">
    <a href="https://github.com/yourusername/keycap-studio/stargazers"><img src="https://img.shields.io/github/stars/yourusername/keycap-studio?style=for-the-badge&color=black&labelColor=white&logo=github" alt="GitHub stars"></a>
    <a href="https://github.com/yourusername/keycap-studio/network/members"><img src="https://img.shields.io/github/forks/yourusername/keycap-studio?style=for-the-badge&color=black&labelColor=white&logo=github" alt="GitHub forks"></a>
    <a href="https://github.com/yourusername/keycap-studio/blob/main/LICENSE"><img src="https://img.shields.io/github/license/yourusername/keycap-studio?style=for-the-badge&color=black&labelColor=white" alt="License"></a>
    <img src="https://img.shields.io/badge/React-18.x-blue?style=for-the-badge&logo=react&logoColor=white&color=black&labelColor=white" alt="React">
    <img src="https://img.shields.io/badge/Tailwind-3.x-blue?style=for-the-badge&logo=tailwindcss&logoColor=white&color=black&labelColor=white" alt="Tailwind">
  </p>
</div>

---

> *"设计不是把一堆滑块和按钮塞进一个灰色的侧边栏里。设计是构建一个环境，一个让创造力自然流淌的「场」。"*

## 👁️ 视觉与哲学 (Vision & Philosophy)

市面上有太多粗制滥造的生成器，它们能工作，但它们没有灵魂。**Keycap Studio** 诞生于对像素级完美的偏执。我们拒绝妥协，拒绝“差不多就行”。

这不是一个简单的表单工具，这是一个基于 CSS 3D 构建的参数化雕塑台。从 1px 的边框到 4px 的自定义滚动条，从包豪斯的经典三原色到敦煌壁画的矿物沉淀，每一个细节都经过了数百次的推敲。

## ✨ 核心特性 (Features)

- **📐 纯粹的 CSS 3D 渲染**：抛弃沉重的 WebGL 引擎，利用原生 DOM 与 CSS 3D Transforms 榨干浏览器的渲染性能，实现轻量级但极具物理质感的立体空间。
- **🎨 极致的色彩美学**：内置 10 组经过严苛筛选的色板（包含包豪斯、敦煌、故宫、高级中性色等）。
- **🧠 智能对比度算法**：基于 YIQ 颜色空间自动计算背景亮度，动态切换字符的黑白颜色，确保在任何极端配色下都拥有绝对的清晰度。
- **🎛️ 医疗级交互面板**：带有毛玻璃质感（Backdrop Blur）的悬浮控制台，抛弃廉价的下拉菜单，采用直观的分段控制器与可视化的色彩微缩图。
- **📤 矢量与位图双轨导出**：支持一键导出高清 PNG 或可无限放大的 SVG 格式。

## 🚀 快速开始 (Quick Start)

```bash
# 克隆这个充满强迫症的仓库
git clone https://github.com/yourusername/keycap-studio.git

# 进入目录
cd keycap-studio

# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

打开浏览器访问 `http://localhost:3000`，感受秩序的魅力。

## 📸 界面预览 (Screenshots)

*(建议在此处替换为实际的高清截图)*
![Screenshot 1](./public/screenshot-1.png)

## 🛠️ 技术栈 (Tech Stack)

- **框架**: [Next.js](https://nextjs.org/) / [React](https://reactjs.org/)
- **样式**: [Tailwind CSS](https://tailwindcss.com/) (极致的 Utility-first 实践)
- **字体**: JetBrains Mono (代码与参数的完美载体)
- **图像处理**: [html-to-image](https://github.com/bubkoo/html-to-image)

## 📜 授权与版权 (License & Copyright)

本项目基于 **MIT License** 开源。你可以自由地使用、修改和分发，但请保留这份对设计的敬畏之心。

**© 2026 Creative by [紫苏子ACG](https://github.com/yourusername).** 
*Designed with paranoia and uncompromising standards.*
