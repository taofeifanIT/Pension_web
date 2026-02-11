# 智慧养老院一体化运营管理平台

## 项目简介

智慧养老院一体化运营管理平台是一个面向养老院的综合管理系统，支持Web网站和移动端，实现养老院全流程数字化管理。

## 技术栈

### 核心框架
- **React 18** + **TypeScript** - 现代化前端框架
- **Vite** - 快速构建工具

### 路由 & 状态管理
- **React Router v6** - 路由管理
- **Zustand** - 轻量级状态管理

### UI 组件库
- **Ant Design 5.x** - 企业级UI组件库
- **Tailwind CSS** - 辅助样式工具

### 数据请求
- **TanStack Query (React Query)** - 数据获取和缓存
- **Axios** - HTTP客户端

### 表单处理
- **React Hook Form** - 高性能表单库
- **Zod** - TypeScript优先的schema验证

### 其他工具
- **Recharts** - 数据可视化图表库
- **Dayjs** - 轻量级日期处理库

## 项目结构

```
pension_web/
├── docs/                    # 项目文档
│   ├── 需求文档.md
│   ├── 技术架构设计.md
│   ├── 数据库设计.md
│   └── 项目结构说明.md
├── src/
│   ├── api/                 # API相关
│   │   ├── client.ts        # Axios实例配置
│   │   ├── types.ts         # API类型定义
│   │   └── services/        # API服务
│   │       ├── auth.ts      # 认证相关API
│   │       ├── elder.ts     # 长者管理API
│   │       ├── task.ts      # 任务管理API
│   │       └── user.ts      # 用户管理API
│   ├── components/          # 公共组件
│   │   ├── PageContainer/   # 页面容器
│   │   ├── ProTable/        # 增强表格
│   │   ├── ProForm/         # 增强表单
│   │   ├── UploadImage/     # 图片上传
│   │   ├── QRCodeScanner/   # 二维码扫描
│   │   ├── ErrorBoundary/   # 错误边界
│   │   └── PageLoading/     # 页面加载
│   ├── contexts/            # React Context
│   │   └── AuthContext.tsx  # 认证上下文
│   ├── hooks/               # 自定义Hooks
│   │   ├── usePermission.ts # 权限Hook
│   │   └── useTable.ts      # 表格数据Hook
│   ├── layouts/             # 布局组件
│   │   └── Layout.tsx       # 主布局
│   ├── mock/                # Mock数据
│   │   ├── auth.ts          # 认证Mock
│   │   ├── elder.ts         # 长者Mock
│   │   ├── task.ts          # 任务Mock
│   │   └── user.ts          # 用户Mock
│   ├── pages/               # 页面组件
│   │   ├── auth/            # 认证页面
│   │   ├── dashboard/       # 工作台
│   │   ├── elder/           # 长者管理
│   │   ├── task/            # 任务中心
│   │   ├── workflow/        # 流程审批
│   │   ├── report/          # 报表中心
│   │   ├── finance/         # 财务管理
│   │   ├── user/            # 用户管理
│   │   ├── document/        # 文档管理
│   │   └── notification/    # 通知公告
│   ├── router/              # 路由配置
│   │   ├── index.tsx        # 路由组件
│   │   └── routes.tsx       # 路由配置
│   ├── stores/              # Zustand状态管理
│   │   └── authStore.ts     # 认证状态
│   ├── utils/               # 工具函数
│   │   ├── index.ts         # 通用工具
│   │   └── request.ts       # 请求封装
│   ├── constants/           # 常量定义
│   │   └── index.ts         # 应用常量
│   ├── App.tsx              # 根组件
│   ├── main.tsx             # 入口文件
│   └── index.css            # 全局样式
├── public/                  # 静态资源
├── index.html               # HTML模板
├── package.json             # 依赖配置
├── vite.config.ts           # Vite配置
├── tsconfig.json            # TypeScript配置
├── tailwind.config.js       # Tailwind配置
├── env.example              # 环境变量示例
└── README.md                # 项目说明
```

## 快速开始

### 1. 安装依赖

```bash
npm install
# 或
yarn install
# 或
pnpm install
```

### 2. 配置环境变量

复制 `env.example` 为 `.env` 并修改配置：

```bash
cp env.example .env
```

编辑 `.env` 文件：
```env
# API配置（后端未就绪时留空）
VITE_API_BASE_URL=

# 是否使用Mock数据（后端未就绪时设为true）
VITE_USE_MOCK=true

# 应用标题
VITE_APP_TITLE=智慧养老院一体化运营管理平台
```

### 编辑器
建议使用vsCode编辑器
安装插件：`ESLint (Publisher:Microsoft)` , `Prettier (Publisher:Rebecca Vest)`
配置vsCode扩展，在settings.json文件中添加下面配置，然后检测扩展是否按照项目定制的规则生效（可能需要重启vsCode）
```Json
   "eslint.validate": [
        "javascript",
        "typescript"
    ],
    "prettier.configPath": ".prettierrc.js",
    "[typescript]": {
        "editor.defaultFormatter": "esbenp.prettier-vscode",
        "editor.formatOnSave": true,
        "editor.formatOnPaste": false
    }
```
打开settings.json文件：mac：Cmd + Shift + P；win：Ctrl + Shift + P，输入settings.json




### 3. 开发环境运行

```bash
npm run dev
# 或
yarn dev
# 或
pnpm dev
```

访问 http://localhost:3000

**测试账号**：
- 用户名：`admin`
- 密码：`123456`

### 4. 构建生产版本

```bash
npm run build
# 或
yarn build
# 或
pnpm build
```

### 5. 预览生产构建

```bash
npm run preview
# 或
yarn preview
# 或
pnpm preview
```

## 核心功能

### 已实现的功能

✅ **项目基础架构**
- React 18 + TypeScript + Vite
- 路由系统（React Router v6）
- 状态管理（Zustand）
- API封装（Axios + React Query）
- Mock数据服务

✅ **通用组件**
- PageContainer - 页面容器
- ProTable - 增强表格组件
- ProForm - 增强表单组件
- UploadImage - 图片上传
- QRCodeScanner - 二维码扫描（占位）
- ErrorBoundary - 错误边界
- PageLoading - 页面加载

✅ **自定义Hooks**
- usePermission - 权限控制
- useTable - 表格数据管理

✅ **页面框架**
- 登录页面（支持Mock登录）
- 工作台（Dashboard）
- 长者管理列表（带Mock数据）
- 任务中心（带Mock数据）
- 其他页面占位

### 待开发的功能

- [ ] 完善各页面功能实现
- [ ] 工作流引擎
- [ ] 报表引擎
- [ ] 权限控制完善
- [ ] 移动端适配
- [ ] 二维码扫描功能集成

## Mock数据说明

当前项目使用Mock数据模拟后端API，可以在没有后端的情况下进行前端开发。

### 启用Mock数据

在 `.env` 文件中设置：
```env
VITE_USE_MOCK=true
```

或者不设置 `VITE_API_BASE_URL`，系统会自动使用Mock数据。

### Mock数据覆盖的API

- ✅ 认证相关（登录、获取用户信息）
- ✅ 长者管理（列表、详情）
- ✅ 任务管理（列表、执行）
- ✅ 用户管理（列表、详情）

### 切换真实API

当后端就绪后，在 `.env` 中设置：
```env
VITE_API_BASE_URL=http://localhost:8080/api
VITE_USE_MOCK=false
```

API服务会自动切换到真实后端。

## 开发规范

### 代码规范
- 使用 ESLint 进行代码检查
- 使用 Prettier 进行代码格式化（建议）
- 遵循 TypeScript 严格模式

### Git提交规范
```
feat: 新功能
fix: 修复bug
docs: 文档更新
style: 代码格式调整
refactor: 代码重构
test: 测试相关
chore: 构建/工具相关
```

### 命名规范
- 组件文件：PascalCase（如 `UserList.tsx`）
- 工具文件：camelCase（如 `formatDate.ts`）
- 常量：UPPER_SNAKE_CASE（如 `API_BASE_URL`）
- 类型/接口：PascalCase（如 `UserInfo`）

## 功能模块

### 四个门户
1. **家属门户** - 长者信息查看、在线服务、透明监督
2. **护工门户** - 任务中心、扫码执行、个人档案
3. **医护门户** - 健康档案、入院评估、任务执行
4. **管理门户** - 数据仪表盘、审批管理、运营分析

### 七大管理模块
1. **长者全周期管理** - 售前跟进、入院办理、在院服务、变更退院
2. **服务与护理标准化管理** - 项目库、套餐配置、任务驱动、质量闭环
3. **生活与健康管理** - 膳食管理、活动管理、健康管理、安全管理
4. **人力资源与绩效管理** - 护工档案、任务量化、绩效考评
5. **资产与房间管理** - 数字化楼栋、房间二维码、床位状态
6. **财务一体化管理** - 账户绑定、自动扣费、智能预警、清晰对账
7. **问卷与持续改进管理** - 多维度问卷、数据驱动改进

### 核心引擎
- **工作流引擎** - 驱动审批、任务流
- **报表引擎** - 生成各类数据看板
- **权限管理引擎** - 控制数据访问

## 相关文档

- [需求文档](./docs/需求文档.md)
- [技术架构设计](./docs/技术架构设计.md)
- [数据库设计](./docs/数据库设计.md)
- [项目结构说明](./docs/项目结构说明.md)

## 许可证

MIT License
