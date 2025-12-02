/**
 * 树节点的通用接口
 */
export interface TreeNode {
  id: number;
  parentId: number | null;
  children?: TreeNode[];
  [key: string]: any;
}

/**
 * 配置选项
 */
export interface ToTreeSmartOptions {
  /** ID 字段名，默认为 'id' */
  idKey?: string;
  /** 父 ID 字段名，默认为 'parentId' */
  parentIdKey?: string;
  /** 子节点字段名，默认为 'children' */
  childrenKey?: string;
  /** 是否保留空的 children 数组，默认为 false */
  keepEmptyChildren?: boolean;
}

/**
 * 将扁平数组转换为树形结构
 * 使用 Map 数据结构实现 O(n) 时间复杂度
 *
 * @param data - 要转换的扁平数组
 * @param options - 配置选项
 * @returns 树形结构的根节点数组
 *
 * @example
 * ```typescript
 * const flatData = [
 *   { id: 1, name: 'Root', parentId: null },
 *   { id: 2, name: 'Child 1', parentId: 1 },
 *   { id: 3, name: 'Child 2', parentId: 1 },
 *   { id: 4, name: 'Grandchild', parentId: 2 }
 * ];
 *
 * const tree = toTreeSmart(flatData);
 * // 结果:
 * // [
 * //   {
 * //     id: 1,
 * //     name: 'Root',
 * //     parentId: null,
 * //     children: [
 * //       {
 * //         id: 2,
 * //         name: 'Child 1',
 * //         parentId: 1,
 * //         children: [
 * //           { id: 4, name: 'Grandchild', parentId: 2 }
 * //         ]
 * //       },
 * //       { id: 3, name: 'Child 2', parentId: 1 }
 * //     ]
 * //   }
 * // ]
 * ```
 */
export function toTreeSmart<T extends TreeNode>(
  data: T[],
  options: ToTreeSmartOptions = {},
): T[] {
  const {
    idKey = 'id',
    parentIdKey = 'parentId',
    childrenKey = 'children',
    keepEmptyChildren = false,
  } = options;

  // 使用浅拷贝复制数组元素，防止修改源数据，同时避免 JSON.parse/stringify 导致的数据丢失（如函数、Symbol等）
  const list: T[] = data.map((item) => ({ ...item }));

  // 使用 Map 构建节点映射，时间复杂度 O(n)
  const nodeMap = new Map<number, T>();

  // 第一次遍历：初始化所有节点
  list.forEach((item) => {
    (item as any)[childrenKey] = []; // 初始化children为空数组
    nodeMap.set((item as any)[idKey], item);
  });

  const roots: T[] = [];

  // 第二次遍历：构建树形结构
  list.forEach((item) => {
    const currentNode = nodeMap.get((item as any)[idKey]);
    const parentId = (item as any)[parentIdKey];

    if (parentId !== null && parentId !== undefined && nodeMap.has(parentId)) {
      // 有父节点，将当前节点添加到父节点的 children 中
      const parentNode = nodeMap.get(parentId);
      if (parentNode) {
        ((parentNode as any)[childrenKey] as T[]).push(currentNode as T);
      }
    } else {
      // 没有父节点，说明是根节点
      roots.push(currentNode as T);
    }
  });

  // 如果不保留空的 children 数组，则递归删除
  if (!keepEmptyChildren) {
    const removeEmptyChildren = (node: any) => {
      if (node[childrenKey] && node[childrenKey].length > 0) {
        node[childrenKey].forEach(removeEmptyChildren);
      } else if (node[childrenKey] && node[childrenKey].length === 0) {
        delete node[childrenKey];
      }
    };
    roots.forEach(removeEmptyChildren);
  }

  return roots;
}

// 默认导出
export default toTreeSmart;
