# 🎵 快乐音乐盒-幼儿版

专为 3-6 岁幼儿设计的音乐启蒙 PWA 应用，基于 Sprunki 正常模式角色形象，完全去除恐怖元素，绿色健康、离线可用。

## ✨ 功能特性

### 🎵 音乐创作模式
- 6 个可爱角色（奥伦、西蒙、萍琪、小灰、维尼、布鲁）
- 拖拽音效道具到角色身上
- 16 种音效：鼓点、旋律、特效、人声
- 自动循环播放，创造节奏

### 🎨 启蒙游戏模式
1. **颜色配对** - 拖拽颜色球给角色上色
2. **节奏模仿** - 跟随角色学习简单节奏
3. **形状分类** - 拖拽形状到对应区域

### 👨‍👩‍👧 家长控制
- 每日使用时间限制（15-120分钟）
- 休息间隔提醒（10-60分钟）
- 音量上限控制（10%-100%）
- 夜间模式自动切换
- 游戏模式开关

### 📱 PWA 特性
- 离线可用（Service Worker 缓存）
- 可安装到手机主屏幕
- 强制竖屏，适配移动端
- 触摸优化（大按钮、防误触）

## 📁 文件结构

```
sprunki/
├── index.html          # 主应用文件（包含内嵌 CSS 和 JS）
├── manifest.json       # PWA 配置文件
├── sw.js              # Service Worker（离线缓存）
├── icons/
│   ├── icon-192x192.png   # 应用图标
│   ├── icon-512x512.png   # 应用图标
│   └── icon.svg           # SVG 源文件
├── generate-icons.js  # 图标生成脚本
└── README.md          # 本文件
```

## 🚀 部署方法

### 方法 1：GitHub Pages（推荐）

1. **创建 GitHub 仓库**
   - 访问 https://github.com/new
   - 仓库名称：`music-box-kids`（或其他）
   - 选择公开（Public）
   - 点击 "Create repository"

2. **上传文件**
   - 将所有文件上传到仓库
   - 或者使用 Git 命令：
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/你的用户名/music-box-kids.git
   git push -u origin main
   ```

3. **启用 GitHub Pages**
   - 进入仓库 Settings → Pages
   - Source 选择 "Deploy from a branch"
   - Branch 选择 "main"，文件夹选择 "/ (root)"
   - 点击 Save
   - 等待几分钟后，访问 `https://你的用户名.github.io/music-box-kids/`

### 方法 2：Vercel（自动部署）

1. 访问 https://vercel.com
2. 用 GitHub 账号登录
3. 点击 "Add New Project"
4. 导入你的仓库
5. 保持默认设置，点击 Deploy
6. 获得 `.vercel.app` 域名

### 方法 3：Netlify（拖拽部署）

1. 访问 https://app.netlify.com/drop
2. 将整个项目文件夹拖拽到页面中
3. 自动获得 `.netlify.app` 域名

### 方法 4：本地测试

```bash
# Python 3
python -m http.server 8000

# Node.js (需安装 http-server)
npx http-server -p 8000

# PHP
php -S localhost:8000
```

然后访问 `http://localhost:8000`

## 📲 安装到手机

### iPhone / iPad（Safari）

1. 用 Safari 打开应用网址
2. 点击底部分享按钮（方框带箭头）
3. 选择 "添加到主屏幕"
4. 点击 "添加"
5. 从主屏幕打开，即可全屏使用

### Android（Chrome）

1. 用 Chrome 打开应用网址
2. 点击右上角菜单（三个点）
3. 选择 "添加到主屏幕" 或 "安装应用"
4. 点击 "安装"
5. 从主屏幕或应用抽屉打开

### 华为/小米等国产安卓

1. 用自带浏览器打开应用网址
2. 点击菜单 → "添加到主屏幕"
3. 或在弹出的安装提示中点击 "安装"

## 🎯 使用指南

### 首次启动
- 打开应用后会看到引导页
- 向左滑动或点击按钮进入下一步
- 点击 "开始探索" 进入主界面

### 音乐模式
1. 长按底部的音效道具（200ms）
2. 拖动到角色身上松手
3. 点击 ▶️ 播放按钮开始播放
4. 角色会按照节拍循环演奏
5. 点击角色单独播放其音效

### 切换游戏模式
- **左右滑动** 操作区域切换
- 或点击顶部的标签切换

### 进入家长设置
- **方法一**：连续点击右上角空白处 5 次
- **方法二**：长按 "?" 帮助按钮 3 秒

### 护眼提醒
- 每 15 分钟（可设置）会弹出休息提醒
- 19:00-08:00 自动切换夜间模式（可关闭）

## 🔧 技术说明

### 音频自动播放
由于浏览器安全策略，音频需要用户交互后才能播放。应用会在首次触摸时自动初始化音频系统。

### 离线使用
首次访问后，所有资源会被缓存。关闭网络后刷新页面仍可正常使用。

### 数据存储
- 使用 LocalStorage 保存设置和游戏进度
- 清除浏览器数据会重置所有内容

## 🎨 自定义角色

如需修改角色外观，编辑 `index.html` 中的 `CHARACTERS` 数组：

```javascript
const CHARACTERS = [
  {
    id: 'oren',
    name: '奥伦',
    color: '#FF8C42',
    svg: `<svg>...</svg>`  // 你的 SVG 代码
  }
];
```

## 📝 浏览器兼容性

| 浏览器 | 支持程度 |
|--------|---------|
| Safari (iOS 14+) | ✅ 完全支持 |
| Chrome (Android 90+) | ✅ 完全支持 |
| Chrome (桌面) | ✅ 支持 |
| Firefox | ⚠️ 部分支持 |
| 微信内置浏览器 | ⚠️ 部分功能受限 |

## ⚠️ 注意事项

1. **音量控制**：应用默认音量 20%，建议在家长设置中根据环境调整
2. **屏幕时间**：建议遵循应用内的休息提醒，保护视力
3. **网络**：首次访问需要网络，之后可离线使用
4. **更新**：有网络时会自动检查更新，刷新页面获取新版本

## 📄 许可证

MIT License - 可自由修改和分发

## 🙏 致谢

- 角色设计灵感来自 Sprunki（已去除恐怖元素，仅保留 Phase 1 可爱形象）
- 音频使用 Tone.js 合成器生成
- 图标使用 Python 脚本生成

---

**祝小朋友玩得开心！🎉**
