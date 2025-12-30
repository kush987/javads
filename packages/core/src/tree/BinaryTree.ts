export class BinaryTreeNode<T> {
  constructor(
    public value: T,
    public left: BinaryTreeNode<T> | null = null,
    public right: BinaryTreeNode<T> | null = null
  ) {}
}

export class BinaryTree<T> {
  root: BinaryTreeNode<T> | null = null

  /* Insert level-order (like heap shape) */
  insert(value: T): void {
    const node = new BinaryTreeNode(value)
    if (!this.root) {
      this.root = node
      return
    }

    const queue: BinaryTreeNode<T>[] = [this.root]
    while (queue.length) {
      const curr = queue.shift()!
      if (!curr.left) {
        curr.left = node
        return
      } else queue.push(curr.left)

      if (!curr.right) {
        curr.right = node
        return
      } else queue.push(curr.right)
    }
  }

  /* Traversals */
  inorder(): T[] {
    const res: T[] = []
    const dfs = (n: BinaryTreeNode<T> | null) => {
      if (!n) return
      dfs(n.left)
      res.push(n.value)
      dfs(n.right)
    }
    dfs(this.root)
    return res
  }

  preorder(): T[] {
    const res: T[] = []
    const dfs = (n: BinaryTreeNode<T> | null) => {
      if (!n) return
      res.push(n.value)
      dfs(n.left)
      dfs(n.right)
    }
    dfs(this.root)
    return res
  }

  postorder(): T[] {
    const res: T[] = []
    const dfs = (n: BinaryTreeNode<T> | null) => {
      if (!n) return
      dfs(n.left)
      dfs(n.right)
      res.push(n.value)
    }
    dfs(this.root)
    return res
  }

  levelOrder(): T[] {
    if (!this.root) return []
    const res: T[] = []
    const q = [this.root]
    while (q.length) {
      const n = q.shift()!
      res.push(n.value)
      if (n.left) q.push(n.left)
      if (n.right) q.push(n.right)
    }
    return res
  }
}


// 🔥 NEXT POWER MOVES

// 1️⃣ Delete in AVL & RB tree
// 2️⃣ TreeMap (RBTree wrapper)
// 3️⃣ TreeSet
// 4️⃣ Iterator / range queries
// 5️⃣ Visualizer animations

// If you want TreeMap / TreeSet next, say the word — you’re now building JDK-level collections 🚀