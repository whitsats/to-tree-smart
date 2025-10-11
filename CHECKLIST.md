# 发布前检查清单 ✅

在发布到 npm 之前，请确保完成以下检查项：

## 📋 必须完成的项目

- [x] ✅ 项目已构建成功（`npm run build`）
- [x] ✅ dist 目录包含所有必要文件
  - [x] index.js (CommonJS)
  - [x] index.esm.js (ES Module)
  - [x] index.d.ts (TypeScript 类型定义)
  - [x] source maps
- [ ] ⚠️ 更新 package.json 中的 `author` 字段
- [ ] ⚠️ 更新 package.json 中的 `repository.url`（如果有 Git 仓库）
- [ ] ⚠️ 确认包名 `to-tree-smart` 是否可用
  - 运行: `npm view to-tree-smart`
  - 如果返回 404，说明可用 ✅
  - 如果已被占用，需要改名 ⚠️

## 🔐 账号准备

- [ ] 已注册 npm 账号
- [ ] 已登录 npm
  - 运行: `npm login`
  - 验证: `npm whoami`
- [ ] 邮箱已验证

## 📝 可选但推荐

- [ ] 创建 Git 仓库并推送到 GitHub/GitLab
- [ ] 添加单元测试
- [ ] 添加 CI/CD 配置
- [ ] 添加徽章到 README（npm 版本、下载量等）

## 🚀 发布命令

### 如果包名可用：

```bash
cd d:\Code\2501A\examTree\to-tree-smart
npm publish
```

### 如果包名被占用，使用作用域包：

1. 修改 `package.json` 中的 name 为 `@你的用户名/to-tree-smart`
2. 运行：

```bash
npm publish --access public
```

## ✅ 发布后验证

- [ ] 访问包页面：https://www.npmjs.com/package/to-tree-smart
- [ ] 在新项目中测试安装：
  ```bash
  npm install to-tree-smart
  ```
- [ ] 测试导入和使用：
  ```typescript
  import { toTreeSmart } from 'to-tree-smart';
  const tree = toTreeSmart([...]);
  ```

## 📊 发布后的下一步

- [ ] 在社交媒体/技术社区分享
- [ ] 收集用户反馈
- [ ] 修复 issues
- [ ] 规划下一个版本

## 🆘 遇到问题？

参考详细指南：

- [QUICK_PUBLISH.md](./QUICK_PUBLISH.md) - 快速发布命令
- [PUBLISH.md](./PUBLISH.md) - 完整发布指南
- [EXAMPLES.md](./EXAMPLES.md) - 使用示例

---

## 当前状态

✅ 已完成：

- 项目结构已创建
- 源代码已编写
- 文档已完善
- 项目已构建
- 所有必要文件已就绪

⚠️ 待完成：

- 更新 package.json 中的个人信息
- 检查包名可用性
- npm 登录
- 执行发布命令

**你现在可以开始发布流程了！** 🎉
