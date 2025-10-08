# 习惯养成/去除移动应用（React Native + Expo + Firebase）

一个用于管理习惯（养成或去除）的跨平台移动应用：
- 邮箱注册登录（Firebase Auth）
- 添加习惯并标记类型：养成（Build）或去除（Quit）
- 每日打卡，计算连续打卡天数（Streak）
- 连续打卡 ≥ 10 天触发身份升级（等级 1~10），10级为最高
- 进度展示与习惯详情

## 技术栈
- React Native（Expo）
- TypeScript
- Firebase Auth + Firestore

## 本地运行步骤
1. 安装 Node.js（>= 18），安装 Expo CLI：
   ```bash
   npm i -g expo-cli
   ```
2. 在项目目录安装依赖：
   ```bash
   npm install
   ```
3. 配置 Firebase：
   - 在 Firebase 控制台创建项目，启用 Email/Password 登录；
   - 创建 Firestore 数据库（区域可选）；
   - 在 `src/services/firebase.ts` 填入你的 `apiKey`, `authDomain`, `projectId`, `appId` 等配置信息（占位符已预置）。

4. 启动开发服务器：
   ```bash
   npm run start
   ```
   使用 Expo Go 扫码或在模拟器上运行。

## 数据模型
- users（集合）
  - id（uid）
  - email
  - level（1~10）
  - createdAt（Timestamp）

- habits（集合）
  - id
  - userId
  - title
  - type（"build" | "quit"）
  - description
  - streak（连续打卡天数）
  - lastCheckInDate（YYYY-MM-DD）
  - createdAt（Timestamp）

- checkins（集合）
  - id
  - habitId
  - userId
  - date（YYYY-MM-DD）
  - createdAt（Timestamp）

## 升级规则
- 当某个习惯 streak ≥ 10 时，触发一次等级升级申请：
  - 将用户等级 `level = min(level + 1, 10)`；
  - 每个用户最多升到 10 级；
  - 升级后可以在个人信息页看到等级更新。

## 主要界面
- 登录/注册页：邮箱注册、邮箱登录
- 主页：习惯列表（显示类型、streak、今日是否已打卡）
- 添加习惯：设置标题、类型（养成/去除）、描述
- 习惯详情：打卡、查看历史、删除习惯
- 个人信息：查看邮箱与等级

## 环境变量与安全
- 请勿提交你的真实 Firebase 密钥到公开仓库；建议在 `.env` 或 GitHub Secrets 中配置，并在 `firebase.ts` 中读取。
- 示例中为了易用，直接在 `firebase.ts` 写入配置；如需更安全，请改为使用 `expo-config` 或 `dotenv`.

## 常见问题
- iOS/Android 真实设备需安装 Expo Go。
- 如出现网络/权限问题，检查 Firebase 规则：
  ```js
  // Firestore 规则（开发阶段）：限制为登录用户访问自己的数据
  rules_version = '2';
  service cloud.firestore {
    match /databases/{database}/documents {
      match /users/{userId} {
        allow read, write: if request.auth != null && request.auth.uid == userId;
      }
      match /habits/{habitId} {
        allow read, write: if request.auth != null && request.resource.data.userId == request.auth.uid;
      }
      match /checkins/{checkinId} {
        allow read, write: if request.auth != null && request.resource.data.userId == request.auth.uid;
      }
    }
  }
  ```

## 项目结构
```
habit-tracker-app
├─ App.tsx
├─ package.json
├─ app.json
├─ babel.config.js
├─ tsconfig.json
└─ src
   ├─ navigation
   │  └─ index.tsx
   ├─ screens
   │  ├─ LoginScreen.tsx
   │  ├─ RegisterScreen.tsx
   │  ├─ HomeScreen.tsx
   │  ├─ AddHabitScreen.tsx
   │  └─ HabitDetailScreen.tsx
   ├─ components
   │  └─ HabitCard.tsx
   ├─ services
   │  ├─ firebase.ts
   │  └─ habits.ts
   └─ theme.ts
```

## 上传到 GitHub
1. 将整个 `habit-tracker-app` 文件夹上传。
2. 在 README 中补充你的 Firebase 配置方式。
3. 建议添加 `.gitignore`，忽略 `node_modules/` 等临时文件。

祝你使用愉快！