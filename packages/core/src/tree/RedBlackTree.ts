enum Color {
  RED,
  BLACK
}

class RBNode<T> {
  color: Color = Color.RED
  constructor(
    public value: T,
    public left: RBNode<T> | null = null,
    public right: RBNode<T> | null = null,
    public parent: RBNode<T> | null = null
  ) {}
}

export class RedBlackTree<T> {
  private root: RBNode<T> | null = null

  constructor(private comparator: (a: T, b: T) => number) {}

  insert(value: T): void {
    let node = new RBNode(value)
    this.root = this.bstInsert(this.root, node)
    this.fixInsert(node)
  }

  private bstInsert(root: RBNode<T> | null, node: RBNode<T>): RBNode<T> {
    if (!root) return node

    if (this.comparator(node.value, root.value) < 0) {
      root.left = this.bstInsert(root.left, node)
      root.left.parent = root
    } else {
      root.right = this.bstInsert(root.right, node)
      root.right.parent = root
    }
    return root
  }

  private fixInsert(k: RBNode<T>) {
    while (k.parent?.color === Color.RED) {
      const gp = k.parent.parent!
      if (k.parent === gp.left) {
        const uncle = gp.right
        if (uncle?.color === Color.RED) {
          k.parent.color = uncle.color = Color.BLACK
          gp.color = Color.RED
          k = gp
        } else {
          if (k === k.parent.right) {
            k = k.parent
            this.rotateLeft(k)
          }
          k.parent!.color = Color.BLACK
          gp.color = Color.RED
          this.rotateRight(gp)
        }
      } else {
        const uncle = gp.left
        if (uncle?.color === Color.RED) {
          k.parent.color = uncle.color = Color.BLACK
          gp.color = Color.RED
          k = gp
        } else {
          if (k === k.parent.left) {
            k = k.parent
            this.rotateRight(k)
          }
          k.parent!.color = Color.BLACK
          gp.color = Color.RED
          this.rotateLeft(gp)
        }
      }
    }
    this.root!.color = Color.BLACK
  }

  private rotateLeft(x: RBNode<T>) {
    const y = x.right!
    x.right = y.left
    if (y.left) y.left.parent = x
    y.parent = x.parent
    if (!x.parent) this.root = y
    else if (x === x.parent.left) x.parent.left = y
    else x.parent.right = y
    y.left = x
    x.parent = y
  }

  private rotateRight(y: RBNode<T>) {
    const x = y.left!
    y.left = x.right
    if (x.right) x.right.parent = y
    x.parent = y.parent
    if (!y.parent) this.root = x
    else if (y === y.parent.left) y.parent.left = x
    else y.parent.right = x
    x.right = y
    y.parent = x
  }

  inorder(): T[] {
    const res: T[] = []
    const dfs = (n: RBNode<T> | null) => {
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