import { Iterator } from "../iteration/Iterator"

class BSTNode<T> {
  constructor(
    public value: T,
    public left: BSTNode<T> | null = null,
    public right: BSTNode<T> | null = null
  ) {}
}

class BSTIterator<T> implements Iterator<T> {
  private stack: BSTNode<T>[] = []
  private current: BSTNode<T> | null = null
  private min: T | null = null
  private max: T | null = null
  private comparator: (a: T, b: T) => number

  constructor(
    root: BSTNode<T> | null,
    comparator: (a: T, b: T) => number,
    min?: T,
    max?: T
  ) {
    this.comparator = comparator
    this.min = min ?? null
    this.max = max ?? null
    this.current = root
    this.pushLeft()
  }

  hasNext(): boolean {
    return this.stack.length > 0
  }

  next(): T {
    if (this.stack.length === 0) {
      throw new Error("No such element")
    }

    const node = this.stack.pop()!
    const value = node.value

    // Check range bounds
    if (this.min !== null && this.comparator(value, this.min) < 0) {
      return this.next()
    }
    if (this.max !== null && this.comparator(value, this.max) > 0) {
      return this.next()
    }

    this.current = node.right
    this.pushLeft()

    return value
  }

  private pushLeft(): void {
    while (this.current) {
      this.stack.push(this.current)
      this.current = this.current.left
    }
  }
}

export class BinarySearchTree<T> {
  private root: BSTNode<T> | null = null
  private comparator: (a: T, b: T) => number

  constructor(comparator?: (a: T, b: T) => number) {
    if (comparator) {
      this.comparator = comparator
    } else {
      // Default comparator for numbers and strings
      this.comparator = (a: T, b: T): number => {
        if (typeof a === "number" && typeof b === "number") {
          return a - b
        }
        if (typeof a === "string" && typeof b === "string") {
          return a.localeCompare(b)
        }
        throw new Error(
          "No comparator provided and types are not number or string. " +
          "Please provide a custom comparator."
        )
      }
    }
  }

  insert(value: T): void {
    if (value === null || value === undefined) {
      throw new Error("BinarySearchTree does not allow null or undefined values")
    }
    this.root = this.insertNode(this.root, value)
  }

  private insertNode(node: BSTNode<T> | null, value: T): BSTNode<T> {
    if (!node) return new BSTNode(value)
    if (this.comparator(value, node.value) < 0)
      node.left = this.insertNode(node.left, value)
    else
      node.right = this.insertNode(node.right, value)
    return node
  }

  contains(value: T): boolean {
    if (value === null || value === undefined) {
      return false
    }
    let curr = this.root
    while (curr) {
      const cmp = this.comparator(value, curr.value)
      if (cmp === 0) return true
      curr = cmp < 0 ? curr.left : curr.right
    }
    return false
  }

  inorder(): T[] {
    const res: T[] = []
    const dfs = (n: BSTNode<T> | null) => {
      if (!n) return
      dfs(n.left)
      res.push(n.value)
      dfs(n.right)
    }
    dfs(this.root)
    return res
  }

  delete(value: T): boolean {
    if (value === null || value === undefined) {
      return false
    }
    const beforeSize = this.size()
    this.root = this.deleteNode(this.root, value)
    return this.size() < beforeSize
  }

  size(): number {
    const count = (node: BSTNode<T> | null): number => {
      if (!node) return 0
      return 1 + count(node.left) + count(node.right)
    }
    return count(this.root)
  }

  private deleteNode(node: BSTNode<T> | null, value: T): BSTNode<T> | null {
    if (!node) return null

    const cmp = this.comparator(value, node.value)
    if (cmp < 0) node.left = this.deleteNode(node.left, value)
    else if (cmp > 0) node.right = this.deleteNode(node.right, value)
    else {
      if (!node.left) return node.right
      if (!node.right) return node.left
      const min = this.min(node.right)
      node.value = min.value
      node.right = this.deleteNode(node.right, min.value)
    }
    return node
  }

  private min(node: BSTNode<T>): BSTNode<T> {
    while (node.left) node = node.left
    return node
  }

  /* ================= Iterator ================= */

  iterator(): Iterator<T> {
    return new BSTIterator(this.root, this.comparator)
  }

  /**
   * Returns iterator for values in range [min, max]
   */
  rangeIterator(min: T, max: T): Iterator<T> {
    return new BSTIterator(this.root, this.comparator, min, max)
  }

  /**
   * Returns all values in range [min, max]
   */
  range(min: T, max: T): T[] {
    const result: T[] = []
    const iterator = this.rangeIterator(min, max)
    while (iterator.hasNext()) {
      result.push(iterator.next())
    }
    return result
  }
}


// 🔥 NEXT POWER MOVES

// 1️⃣ Delete in AVL & RB tree
// 2️⃣ TreeMap (RBTree wrapper)
// 3️⃣ TreeSet
// 4️⃣ Iterator / range queries
// 5️⃣ Visualizer animations

// If you want TreeMap / TreeSet next, say the word — you’re now building JDK-level collections 🚀