# 李东澳个人简历网站

一个现代化、响应式的个人简历网站，采用毛玻璃效果和高级动画设计，展示机械自动化工程师的专业技能和项目经历。

## 🚀 项目特色

- **现代化设计**: 采用毛玻璃效果和渐变色彩，营造高级视觉体验
- **响应式布局**: 完美适配桌面端和移动端设备
- **流畅动画**: 技能标签随机浮动动画，页面滚动视差效果
- **AI聊天助手**: 右下角可展开的智能助手，可询问简历相关内容
- **无导航栏设计**: 一体化布局，避免传统导航栏的割裂感
- **性能优化**: 懒加载、预加载等优化策略

## 🛠️ 技术栈

### 前端技术
- **HTML5**: 语义化标签，提升SEO和可访问性
- **CSS3**: 
  - CSS Grid & Flexbox 布局
  - CSS Variables 主题系统
  - 毛玻璃效果 (backdrop-filter)
  - 渐变背景和阴影效果
  - 响应式媒体查询
- **JavaScript (ES6+)**:
  - 模块化编程
  - Intersection Observer API
  - 动画控制
  - 事件处理

### 设计特性
- **毛玻璃效果**: 使用 `backdrop-filter: blur()` 实现
- **渐变色彩**: 多层次渐变背景和文字效果
- **动画系统**: 
  - 技能标签随机浮动
  - 页面滚动视差
  - 元素进入视口动画
  - 鼠标跟随效果
- **主题系统**: 支持深色/浅色模式自动切换

## 📁 项目结构

```
├── index.html          # 主页面文件
├── styles.css          # 样式文件
├── script.js           # JavaScript功能文件
└── README.md           # 项目说明文档
```

## 🎨 设计亮点

### 1. 毛玻璃效果
```css
backdrop-filter: blur(20px);
background: rgba(255, 255, 255, 0.1);
border: 1px solid rgba(255, 255, 255, 0.2);
```

### 2. 技能浮动动画
- 随机延迟启动
- 平滑的上下浮动
- 随机暂停和恢复
- 避免同时出现，保持自然感

### 3. 响应式设计
- 移动端优先设计
- 灵活的网格布局
- 触摸友好的交互
- 自适应字体大小

### 4. AI聊天助手
- 右下角浮动按钮
- 可展开的聊天窗口
- 智能回复系统
- 键盘快捷键支持 (Ctrl+K)

## 🚀 部署到 Deno Deploy

### 方法一：通过 GitHub 部署

1. **上传到 GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/your-repo-name.git
   git push -u origin main
   ```

2. **在 Deno Deploy 部署**
   - 访问 [Deno Deploy](https://dash.deno.com/)
   - 点击 "New Project"
   - 选择 "Import from GitHub repository"
   - 选择你的仓库
   - 设置项目名称
   - 点击 "Deploy"

### 方法二：直接部署

1. **创建 Deno 配置文件**
   ```typescript
   // main.ts
   import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
   import { serveDir } from "https://deno.land/std@0.168.0/http/file_server.ts";

   serve((req) => {
     const url = new URL(req.url);
     
     if (url.pathname === "/") {
       return new Response(Deno.readTextFileSync("./index.html"), {
         headers: { "content-type": "text/html" },
       });
     }
     
     return serveDir(req, {
       fsRoot: ".",
       showDirListing: false,
     });
   });
   ```

2. **部署命令**
   ```bash
   deno deploy --project=your-project-name main.ts
   ```

### 方法三：使用 Deno Deploy CLI

1. **安装 Deno Deploy CLI**
   ```bash
   deno install --allow-read --allow-write --allow-env --allow-net --allow-run --no-check -r -f https://deno.land/x/deploy/deployctl.ts
   ```

2. **部署**
   ```bash
   deployctl deploy --project=your-project-name --entrypoint=main.ts
   ```

## 🔧 本地开发

### 环境要求
- 现代浏览器 (Chrome 88+, Firefox 87+, Safari 14+)
- 支持 ES6+ 和 CSS Grid

### 运行方式

1. **直接打开**
   ```bash
   # 在项目目录下
   open index.html
   ```

2. **使用本地服务器**
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Node.js
   npx serve .
   
   # Deno
   deno run --allow-net --allow-read https://deno.land/std/http/file_server.ts
   ```

3. **访问**
   ```
   http://localhost:8000
   ```

## 📱 浏览器兼容性

| 浏览器 | 版本要求 | 支持状态 |
|--------|----------|----------|
| Chrome | 88+ | ✅ 完全支持 |
| Firefox | 87+ | ✅ 完全支持 |
| Safari | 14+ | ✅ 完全支持 |
| Edge | 88+ | ✅ 完全支持 |
| IE | - | ❌ 不支持 |

## 🎯 功能特性

### 核心功能
- [x] 响应式设计
- [x] 毛玻璃效果
- [x] 技能浮动动画
- [x] AI聊天助手
- [x] 平滑滚动
- [x] 视差效果
- [x] 主题切换
- [x] 键盘快捷键

### 交互功能
- [x] 鼠标跟随效果
- [x] 元素进入动画
- [x] 悬停效果
- [x] 触摸支持
- [x] 性能优化

## 🔮 未来规划

- [ ] 接入真实AI API
- [ ] 添加多语言支持
- [ ] 实现PWA功能
- [ ] 添加暗黑模式切换
- [ ] 优化SEO
- [ ] 添加访问统计

## 📄 许可证

MIT License - 详见 [LICENSE](LICENSE) 文件

## 👨‍💻 作者

**李东澳**
- 邮箱: 17192413622@163.com
- GitHub: [@Lihu-PR](https://github.com/Lihu-PR)
- 微信: lihu15712454281

## 🙏 致谢

感谢以下开源项目和服务：
- [Inter Font](https://fonts.google.com/specimen/Inter) - 字体
- [Font Awesome](https://fontawesome.com/) - 图标
- [Deno Deploy](https://deno.com/deploy) - 部署平台

---

⭐ 如果这个项目对你有帮助，请给个 Star 支持一下！
