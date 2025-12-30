# Hiyo H5 & Official Website

Hiyo H5 是 Hiyo 社交平台的官网及 H5 移动端网页，基于 Vue 3 和 Tailwind CSS 开发。它提供了应用介绍、下载引导以及核心社交功能的网页版实现。

## 🌐 技术栈 (Tech Stack)

- **前端框架**: [Vue 3](https://vuejs.org/) (Composition API)
- **构建工具**: [Vite](https://vitejs.dev/)
- **样式处理**: [Tailwind CSS](https://tailwindcss.com/)
- **路由管理**: [Vue Router](https://router.vuejs.org/)
- **国际化**: [Vue I18n](https://vue-i18n.intlify.dev/) (支持中英文)
- **部署方案**: Docker + Nginx

## ✨ 主要功能 (Features)

- **响应式官网**: 适配 PC 和移动端。
- **动态广场**: 网页版动态浏览。
- **应用下载**: 提供 Android 应用下载引导。
- **多语言支持**: 实时切换中/英文界面。
- **用户认证**: 网页端登录、注册及找回密码。
- **关于与隐私**: 完善的服务条款、隐私政策及关于我们页面。

## 🚀 开发与构建 (Development)

### 1. 安装依赖
```bash
npm install
```

### 2. 本地开发
```bash
npm run dev
```
访问地址: `http://localhost:5173`

### 3. 项目构建
```bash
npm run build
```
构建产物将输出在 `dist/` 目录。

## 🐳 容器化部署 (Deployment)

项目包含了 Dockerfile 和 Nginx 配置文件，可以直接构建镜像部署：

```bash
# 构建镜像
docker build -t hiyo-h5 .

# 运行容器
docker run -d -p 80:80 hiyo-h5
```

## 📂 项目结构 (Project Structure)

```
hiyo-h5/
├── public/             # 静态资源 (favicon, icons)
├── src/                # 源代码
│   ├── api/            # 接口请求定义
│   ├── assets/         # 样式、图片资源
│   ├── components/     # 通用 Vue 组件
│   ├── i18n/           # 国际化语言包 (en/zh)
│   ├── router/         # 路由配置
│   ├── views/          # 页面级组件
│   ├── App.vue         # 根组件
│   └── main.js         # 入口文件
├── Dockerfile          # Docker 构建脚本
├── nginx.conf          # Nginx 生产环境配置
├── tailwind.config.js  # Tailwind CSS 配置
└── vite.config.js      # Vite 配置文件
```

## 🤝 贡献 (Contributing)
期待您的 Pull Request 或 Issue！

## 📄 许可证 (License)
Apache 2.0
