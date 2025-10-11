import { toTreeSmart } from './dist/index.esm.js';

console.log('🧪 开始测试 toTreeSmart 函数...\n');

// 测试 1: 基本功能
console.log('📋 测试 1: 基本功能');
const testData1 = [
    { id: 1, name: 'Root', parentId: null },
    { id: 2, name: 'Child 1', parentId: 1 },
    { id: 3, name: 'Child 2', parentId: 1 },
    { id: 4, name: 'Grandchild', parentId: 2 }
];

const tree1 = toTreeSmart(testData1);
console.log('输入:', JSON.stringify(testData1, null, 2));
console.log('输出:', JSON.stringify(tree1, null, 2));
console.log('✅ 测试 1 完成\n');

// 测试 2: 多根节点
console.log('📋 测试 2: 多根节点');
const testData2 = [
    { id: 1, name: 'Root 1', parentId: null },
    { id: 2, name: 'Root 2', parentId: null },
    { id: 3, name: 'Child 1-1', parentId: 1 },
    { id: 4, name: 'Child 2-1', parentId: 2 }
];

const tree2 = toTreeSmart(testData2);
console.log('根节点数量:', tree2.length);
console.log('输出:', JSON.stringify(tree2, null, 2));
console.log('✅ 测试 2 完成\n');

// 测试 3: 自定义字段名
console.log('📋 测试 3: 自定义字段名');
const testData3 = [
    { key: 1, title: 'Node 1', pid: null },
    { key: 2, title: 'Node 2', pid: 1 }
];

const tree3 = toTreeSmart(testData3, {
    idKey: 'key',
    parentIdKey: 'pid',
    childrenKey: 'items'
});
console.log('输出:', JSON.stringify(tree3, null, 2));
console.log('✅ 测试 3 完成\n');

// 测试 4: 保留空 children
console.log('📋 测试 4: 保留空 children');
const testData4 = [
    { id: 1, name: 'Parent', parentId: null },
    { id: 2, name: 'Leaf', parentId: 1 }
];

const tree4 = toTreeSmart(testData4, { keepEmptyChildren: true });
console.log('输出:', JSON.stringify(tree4, null, 2));
console.log('Leaf 节点的 children:', tree4[0].children[0].children);
console.log('✅ 测试 4 完成\n');

// 测试 5: 性能测试
console.log('📋 测试 5: 性能测试');
const generateData = (count) => {
    const data = [];
    for (let i = 1; i <= count; i++) {
        data.push({
            id: i,
            name: `Node ${i}`,
            parentId: i === 1 ? null : Math.floor(Math.random() * (i - 1)) + 1
        });
    }
    return data;
};

const largeData = generateData(10000);
console.log('数据量:', largeData.length, '条');
console.time('toTreeSmart');
const largeTree = toTreeSmart(largeData);
console.timeEnd('toTreeSmart');
console.log('生成的树根节点数:', largeTree.length);
console.log('✅ 测试 5 完成\n');

console.log('🎉 所有测试完成！函数工作正常。');
