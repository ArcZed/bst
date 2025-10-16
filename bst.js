import { mergeSort } from "mfmergesort";

class Node {
    constructor(data) {
        this.data = data;
        this.left = null;
        this.right = null;
    }
}

export class Tree {
    constructor (arr) {
        let a =  this.removeDup(mergeSort(arr))
        this.root = this.buildTree(a)
    }

    removeDup (a) {
        for (let i = 0; i < a.length; i++){
            if(a[i] == a[i+1])  a.splice(i,1) 
        }
    return a
    }

    buildTree (arr) {

        if (arr.length == 0) return null

        let rootInd = Math.floor(arr.length/2);

        let left = arr.slice(0, rootInd);
        let right = arr.slice(rootInd + 1);
        
        let root = new Node(arr[rootInd])

        root.left = this.buildTree(left);
        root.right = this.buildTree(right);

        return root
    }

    insert (value, node = this.root) {
        if (!node) {
            return new Node(value)
        }
        
        if (node.data == value) return node

        if (node.data > value) node.left = this.insert(value, node.left)
        else if (node.data < value) node.right = this.insert(value, node.right)

        return node
    }

    findSuccessor (val, node = this.root) {
        if (!node)  return node
        if(!node.left) return node
        if (node.data > val)  return this.findSuccessor(val, node.left)
        else if (node.data < val) return this.findSuccessor(val, node.right)
    }
    
    deleteItem (val, node = this.root) {

        if (!node) return null

        //traverse the nodes
        if (node.data < val) node.right = this.deleteItem(val, node.right);
        else if (node.data > val) node.left = this.deleteItem(val, node.left);
        //delete functionality
        else {
            //leaf node
            if (!node.right && !node.left) return null
            //node with one children
            if (!node.left) return node.right
            if (!node.right)return node.left
            
            console.log(node)
            //node with both children
            let newNode = this.findSuccessor(val, node.right);
            this.deleteItem(newNode.data, node.right)
            node.data = newNode.data
        }
        return node
    }

    find (val, node = this.root) {
        if (!node) return null
        if(node.data > val) return this.find(val, node.left)
        else if (node.data < val) return this.find(val, node.right)
        return node
    }

    levelOrderForEach(callback, node = this.root, queue = [node]) {
        if (!callback) throw new Error('Callback function is required')

        if (queue.length == 0) return 

        callback(node);
        queue.shift()
        
        if (node.left) queue.push(node.left)
        if (node.right) queue.push(node.right)

        this.levelOrderForEach(callback, queue[0], queue)
    }
    // left root right
    inOrderForEach(callback, node = this.root) {
        if (!callback) throw new Error('Callback function is required')

        if (!node) return 

        if (node.left) this.inOrderForEach(callback, node.left)
        callback(node)
        if (node.right) this.inOrderForEach(callback, node.right)
    }

    preOrderForEach(callback, node = this.root) {
        if (!callback) throw new Error('Callback function is required')

        if (!node) return
        
        callback(node)
        if (node.left) this.preOrderForEach(callback, node.left)
        if (node.right) this.preOrderForEach(callback, node.right)
    }

    postOrderForEach(callback, node = this.root) {
        if (!callback) throw new Error('Callback function is required')

        if (!node) return
            
        if (node.left) this.postOrderForEach(callback, node.left)
        if (node.right) this.postOrderForEach(callback, node.right)
        callback(node)
    }

    

    height (val, node = this.root, left = 0, right = 0) {

        if ( !node ) return -1

        if (node.data == val) {
            if (node.left) {
                left = this.height(node.left.data, node.left)
                left++
            }
            if (node.right) {
                right = this.height(node.right.data, node.right)
                right++
            }
            return Math.max(left, right)
        }
        else if (node.data > val) return this.height(val, node.left)  
        else if (node.data < val) return this.height(val, node.right)
    }

    depth(val, node = this.root) {

        if ( !node ) return NaN

        if (node.data > val) return 1 + this.depth(val, node.left)  
        if (node.data < val) return 1 + this.depth(val, node.right)
        return 0
    }

    testBalanced(node = this.root) {
        if (!node) return 0

        let left = this.testBalanced(node.left)
        if (left == -1) return -1
        let right = this.testBalanced(node.right)
        if (right == -1) return -1
        if(Math.abs(left - right) > 1) return -1

        return 1 + Math.max(left, right)
    }
    isBalanced () {
        return this.testBalanced(this.root) > 0
    }

    rebalance () {
        let arr = []

        this.levelOrderForEach(x => arr.push(x.data))

        this.root = this.buildTree(mergeSort(arr))
    }
}