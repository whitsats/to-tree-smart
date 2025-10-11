# 快速发布命令

## 如果你准备好发布了，按照以下步骤操作：

### 第 1 步：登录 npm（如果还没登录）

```bash
cd d:\Code\2501A\examTree\to-tree-smart
npm login
```

### 第 2 步：检查包名是否可用

```bash
npm view to-tree-smart
```

如果返回 404 错误，说明包名可用！

### 第 3 步：直接发布

```bash
npm publish
```

---

## 如果包名已被占用

### 方案 1：使用带作用域的包名

1. 修改 package.json 中的 name：

```json
{
  "name": "@你的npm用户名/to-tree-smart",
  ...
}
```

2. 发布公开的作用域包：

```bash
npm publish --access public
```

### 方案 2：换个名字

可以尝试的包名：

- `array-to-tree-smart`
- `flat-to-tree-smart`
- `tree-converter-smart`
- `smart-tree-builder`
- `to-tree-fast`

修改 package.json 中的 name 字段，然后运行：

```bash
npm publish
```

---

## 发布后

1. 访问你的包页面： https://www.npmjs.com/package/to-tree-smart

2. 在其他项目中安装测试：

```bash
npm install to-tree-smart
```

3. 使用示例：

```typescript
import { toTreeSmart } from 'to-tree-smart';

const data = [
  { id: 1, name: 'Root', parentId: null },
  { id: 2, name: 'Child', parentId: 1 },
];

const tree = toTreeSmart(data);
console.log(tree);
```

---

## 遇到问题？

### 需要验证邮箱

npm 会发送验证邮件到你注册时使用的邮箱，点击邮件中的链接验证。

### 登录失败

确保使用正确的用户名和密码。如果启用了双因素认证(2FA)，需要输入验证码。

### 权限错误

确保你有发布权限，检查是否已登录：

```bash
npm whoami
```

### 版本冲突

如果已经发布过，需要更新版本号：

```bash
npm version patch
npm publish
```
