class AVLNode<T> {
  height = 1
  constructor(
    public value: T,
    public left: AVLNode<T> | null = null,
    public right: AVLNode<T> | null = null
  ) {}
}

export class AVLTree<T> {
  private root: AVLNode<T> | null = null

  constructor(private comparator: (a: T, b: T) => number) {}

  insert(value: T): void {
    this.root = this.insertNode(this.root, value)
  }

  private insertNode(node: AVLNode<T> | null, value: T): AVLNode<T> {
    if (!node) return new AVLNode(value)

    if (this.comparator(value, node.value) < 0)
      node.left = this.insertNode(node.left, value)
    else
      node.right = this.insertNode(node.right, value)

    node.height = 1 + Math.max(this.h(node.left), this.h(node.right))
    return this.balance(node)
  }

  private balance(node: AVLNode<T>): AVLNode<T> {
    const bf = this.h(node.left) - this.h(node.right)

    // LL
    if (bf > 1 && this.h(node.left!.left) >= this.h(node.left!.right))
      return this.rotateRight(node)

    // RR
    if (bf < -1 && this.h(node.right!.right) >= this.h(node.right!.left))
      return this.rotateLeft(node)

    // LR
    if (bf > 1) {
      node.left = this.rotateLeft(node.left!)
      return this.rotateRight(node)
    }

    // RL
    if (bf < -1) {
      node.right = this.rotateRight(node.right!)
      return this.rotateLeft(node)
    }

    return node
  }

  private rotateRight(y: AVLNode<T>): AVLNode<T> {
    const x = y.left!
    y.left = x.right
    x.right = y
    y.height = 1 + Math.max(this.h(y.left), this.h(y.right))
    x.height = 1 + Math.max(this.h(x.left), this.h(x.right))
    return x
  }

  private rotateLeft(x: AVLNode<T>): AVLNode<T> {
    const y = x.right!
    x.right = y.left
    y.left = x
    x.height = 1 + Math.max(this.h(x.left), this.h(x.right))
    y.height = 1 + Math.max(this.h(y.left), this.h(y.right))
    return y
  }

  private h(n: AVLNode<T> | null): number {
    return n?.height ?? 0
  }

  inorder(): T[] {
    const res: T[] = []
    const dfs = (n: AVLNode<T> | null) => {
      if (!n) return
      dfs(n.left)
      res.push(n.value)
      dfs(n.right)
    }
    dfs(this.root)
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