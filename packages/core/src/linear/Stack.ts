/**
 * Java-style Stack implementation using Singly Linked List
 *
 * Time Complexity:
 *  - push:     O(1)
 *  - pop:      O(1)
 *  - peek:     O(1)
 *  - search:   O(n)
 */
class StackNode<T> {
  constructor(
    public value: T,
    public next: StackNode<T> | null = null
  ) {}
}

/* ================= Iterator ================= */

interface Iterator<T> {
  hasNext(): boolean
  next(): T
}

class StackIterator<T> implements Iterator<T> {
  private current: StackNode<T> | null

  constructor(top: StackNode<T> | null) {
    this.current = top
  }

  hasNext(): boolean {
    return this.current !== null
  }

  next(): T {
    if (!this.current) {
      throw new Error("No such element")
    }
    const val = this.current.value
    this.current = this.current.next
    return val
  }
}

/* ================= Stack ================= */

export class Stack<T> {
  private top: StackNode<T> | null = null
  private length = 0

  /* ---------- Core APIs ---------- */

  push(value: T): T {
    this.top = new StackNode(value, this.top)
    this.length++
    return value
  }

  pop(): T {
    if (!this.top) {
      throw new Error("Stack is empty")
    }
    const val = this.top.value
    this.top = this.top.next
    this.length--
    return val
  }

  peek(): T {
    if (!this.top) {
      throw new Error("Stack is empty")
    }
    return this.top.value
  }

  /* ---------- Java Stack APIs ---------- */

  empty(): boolean {
    return this.length === 0
  }

  /**
   * Returns 1-based position from top, or -1 if not found
   * (Java Stack behavior)
   */
  search(value: T): number {
    let curr = this.top
    let pos = 1
    while (curr) {
      if (curr.value === value) return pos
      curr = curr.next
      pos++
    }
    return -1
  }

  /* ---------- Utilities ---------- */

  size(): number {
    return this.length
  }

  isEmpty(): boolean {
    return this.length === 0
  }

  clear(): void {
    this.top = null
    this.length = 0
  }

  contains(value: T): boolean {
    return this.search(value) !== -1
  }

  toArray(): T[] {
    const result: T[] = []
    let curr = this.top
    while (curr) {
      result.push(curr.value)
      curr = curr.next
    }
    return result
  }

  forEach(fn: (value: T) => void): void {
    let curr = this.top
    while (curr) {
      fn(curr.value)
      curr = curr.next
    }
  }

  iterator(): Iterator<T> {
    return new StackIterator(this.top)
  }

  /* ---------- Stack Algorithms ---------- */

  /**
   * Reverses the stack in-place
   */
  reverse(): void {
    if (this.length <= 1) return

    const arr = this.toArray()
    this.clear()
    for (const val of arr) {
      this.push(val)
    }
  }

  /**
   * Sorts the stack using the provided comparator
   * Creates a new sorted stack (does not modify original)
   */
  sort(comparator?: (a: T, b: T) => number): Stack<T> {
    const arr = this.toArray()
    
    if (comparator) {
      arr.sort(comparator)
    } else {
      // Default comparison for numbers and strings
      if (typeof arr[0] === "number") {
        arr.sort((a, b) => (a as number) - (b as number))
      } else if (typeof arr[0] === "string") {
        arr.sort((a, b) => String(a).localeCompare(String(b)))
      } else {
        throw new Error("Cannot sort: provide a comparator for non-primitive types")
      }
    }

    const sorted = new Stack<T>()
    for (const val of arr) {
      sorted.push(val)
    }
    return sorted
  }
}


// 🔥 NEXT POWER UPGRADES

// 1️⃣ Thread-safe SynchronizedStack
// 2️⃣ Deque-based Stack
// 3️⃣ Visualizer step emitter
// 4️⃣ Immutable Stack
// 5️⃣ Stack algorithms (reverse, sort)

// If you want, next I can:

// Add thread-safe version

// Add Deque

// Add Visualizer hooks

// Align 100% with Java Deque

// Just say the word 🚀