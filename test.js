import { Tree } from "./bst.js";
let arr = [
  57, 23, 89, 12, 68, 34, 90, 11, 77, 45, 66, 92, 3, 81, 59, 5, 39, 74, 18, 36,
  47, 25, 58, 83, 42, 93, 8, 85, 41, 99, 16, 31, 46, 55, 9, 32, 28, 60, 13, 37,
  63, 7, 48, 61, 10, 49, 19, 30, 62, 64, 26, 21, 80, 22, 71, 67, 17, 29, 33, 35,
  50, 27, 2, 14, 75, 1, 43, 70, 15, 40, 38, 24, 72, 73, 20, 65, 52, 4, 6, 76,
  44, 78, 51, 54, 84, 86, 53, 79, 87, 88, 82, 56, 91, 94, 95, 96, 97, 98, 100
]

let tree = new Tree(arr);

const prettyPrint = (node, prefix = '', isLeft = true) => {
    if (node === null) {
      return;
    }
    if (node.right !== null) {
      prettyPrint(node.right, `${prefix}${isLeft ? '│   ' : '    '}`, false);
    }

    console.log(`${prefix}${isLeft ? '└── ' : '┌── '}${node.data}`);
    if (node.left !== null) {
      prettyPrint(node.left, `${prefix}${isLeft ? '    ' : '│   '}`, true);
    }
};

console.log(tree.isBalanced())

tree.levelOrderForEach(x => console.log(x.data))
console.log('break')
tree.preOrderForEach(x => console.log(x.data))
console.log('break')
tree.inOrderForEach(x => console.log(x.data))
console.log('break')
tree.postOrderForEach(x => console.log(x.data))

tree.insert(101)
tree.insert(150)
tree.insert(10000000)

console.log(tree.isBalanced())

tree.rebalance()

console.log(tree.isBalanced())

tree.levelOrderForEach(x => console.log(x.data))
console.log('break')
tree.preOrderForEach(x => console.log(x.data))
console.log('break')
tree.inOrderForEach(x => console.log(x.data))
console.log('break')
tree.postOrderForEach(x => console.log(x.data))

prettyPrint(tree.root)