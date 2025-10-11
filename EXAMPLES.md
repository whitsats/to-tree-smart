# 使用示例

## 示例 1: 基本用法

```typescript
import { toTreeSmart } from 'to-tree-smart';

const flatData = [
  { id: 1, name: '系统管理', parentId: null },
  { id: 2, name: '用户管理', parentId: 1 },
  { id: 3, name: '角色管理', parentId: 1 },
  { id: 4, name: '用户列表', parentId: 2 },
  { id: 5, name: '新增用户', parentId: 2 },
  { id: 6, name: '编辑用户', parentId: 2 },
];

const tree = toTreeSmart(flatData);
console.log(JSON.stringify(tree, null, 2));
```

输出：

```json
[
  {
    "id": 1,
    "name": "系统管理",
    "parentId": null,
    "children": [
      {
        "id": 2,
        "name": "用户管理",
        "parentId": 1,
        "children": [
          { "id": 4, "name": "用户列表", "parentId": 2 },
          { "id": 5, "name": "新增用户", "parentId": 2 },
          { "id": 6, "name": "编辑用户", "parentId": 2 }
        ]
      },
      { "id": 3, "name": "角色管理", "parentId": 1 }
    ]
  }
]
```

## 示例 2: 菜单树

```typescript
import { toTreeSmart } from 'to-tree-smart';

interface MenuItem {
  id: number;
  name: string;
  icon: string;
  route: string;
  parentId: number | null;
  children?: MenuItem[];
}

const menus: MenuItem[] = [
  { id: 1, name: '首页', icon: 'home', route: '/home', parentId: null },
  { id: 2, name: '设置', icon: 'setting', route: '/settings', parentId: null },
  {
    id: 3,
    name: '个人信息',
    icon: 'user',
    route: '/settings/profile',
    parentId: 2,
  },
  {
    id: 4,
    name: '系统设置',
    icon: 'system',
    route: '/settings/system',
    parentId: 2,
  },
];

const menuTree = toTreeSmart<MenuItem>(menus);
```

## 示例 3: 组织架构树

```typescript
import { toTreeSmart } from 'to-tree-smart';

interface Department {
  id: number;
  name: string;
  manager: string;
  parentId: number | null;
  children?: Department[];
}

const departments: Department[] = [
  { id: 1, name: '总经办', manager: '张三', parentId: null },
  { id: 2, name: '技术部', manager: '李四', parentId: 1 },
  { id: 3, name: '市场部', manager: '王五', parentId: 1 },
  { id: 4, name: '前端组', manager: '赵六', parentId: 2 },
  { id: 5, name: '后端组', manager: '钱七', parentId: 2 },
];

const orgTree = toTreeSmart<Department>(departments);
```

## 示例 4: 自定义字段名

```typescript
import { toTreeSmart } from 'to-tree-smart';

const data = [
  { key: 1, title: 'Node 1', pid: null },
  { key: 2, title: 'Node 2', pid: 1 },
  { key: 3, title: 'Node 3', pid: 1 },
];

const tree = toTreeSmart(data, {
  idKey: 'key',
  parentIdKey: 'pid',
  childrenKey: 'items',
});

// 输出的树结构将使用 'items' 而不是 'children'
```

## 示例 5: 在 React 中使用

```tsx
import React, { useState, useEffect } from 'react';
import { toTreeSmart } from 'to-tree-smart';
import { Tree } from 'antd';

interface MenuItem {
  id: number;
  name: string;
  parentId: number | null;
  children?: MenuItem[];
}

export default function MenuTree() {
  const [treeData, setTreeData] = useState<MenuItem[]>([]);

  useEffect(() => {
    // 从 API 获取扁平数据
    fetch('/api/menus')
      .then((res) => res.json())
      .then((flatData) => {
        // 转换为树形结构
        const tree = toTreeSmart<MenuItem>(flatData);
        setTreeData(tree);
      });
  }, []);

  return <Tree treeData={treeData} />;
}
```

## 示例 6: 多根节点

```typescript
import { toTreeSmart } from 'to-tree-smart';

const data = [
  { id: 1, name: '根节点 1', parentId: null },
  { id: 2, name: '根节点 2', parentId: null },
  { id: 3, name: '子节点 1-1', parentId: 1 },
  { id: 4, name: '子节点 2-1', parentId: 2 },
];

const tree = toTreeSmart(data);
// 返回包含两个根节点的数组
console.log(tree.length); // 2
```

## 示例 7: 保留空 children

```typescript
import { toTreeSmart } from 'to-tree-smart';

const data = [
  { id: 1, name: 'Parent', parentId: null },
  { id: 2, name: 'Leaf Node', parentId: 1 },
];

const tree = toTreeSmart(data, {
  keepEmptyChildren: true,
});

// Leaf Node 将保留 children: []
console.log(tree[0].children[0].children); // []
```

## 性能测试

```typescript
import { toTreeSmart } from 'to-tree-smart';

// 生成大量测试数据
const generateData = (count: number) => {
  const data = [];
  for (let i = 1; i <= count; i++) {
    data.push({
      id: i,
      name: `Node ${i}`,
      parentId: i === 1 ? null : Math.floor(Math.random() * (i - 1)) + 1,
    });
  }
  return data;
};

const testData = generateData(10000);

console.time('toTreeSmart');
const tree = toTreeSmart(testData);
console.timeEnd('toTreeSmart');
// 通常在几毫秒内完成
```
