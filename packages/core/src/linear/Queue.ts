/**
 * Java-style Queue implementation using Singly Linked List
 *
 * Time Complexity:
 *  - offer / add:   O(1)
 *  - poll / remove:O(1)
 *  - peek / element:O(1)
 *  - contains:     O(n)
 */
class QueueNode<T> {
  constructor(
    public value: T,
    public next: QueueNode<T> | null = null
  ) {}
}

/* ================= Iterator ================= */

interface Iterator<T> {
  hasNext(): boolean
  next(): T
}

class QueueIterator<T> implements Iterator<T> {
  private current: QueueNode<T> | null

  constructor(head: QueueNode<T> | null) {
    this.current = head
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

/* ================= Queue ================= */

export class Queue<T> {
  private head: QueueNode<T> | null = null
  private tail: QueueNode<T> | null = null
  private length = 0

  /* ---------- Java Queue APIs ---------- */

  /**
   * Inserts element (returns false only if bounded queue is full)
   */
  offer(value: T): boolean {
    const node = new QueueNode(value)

    if (!this.tail) {
      this.head = this.tail = node
    } else {
      this.tail.next = node
      this.tail = node
    }

    this.length++
    return true
  }

  /**
   * Same as offer(), but throws on failure
   */
  add(value: T): boolean {
    const success = this.offer(value)
    if (!success) {
      throw new Error("Queue full")
    }
    return true
  }

  /**
   * Retrieves and removes head or null
   */
  poll(): T | null {
    if (!this.head) return null

    const val = this.head.value
    this.head = this.head.next
    if (!this.head) this.tail = null

    this.length--
    return val
  }

  /**
   * Retrieves and removes head (throws if empty)
   */
  remove(): T {
    const val = this.poll()
    if (val === null) {
      throw new Error("Queue is empty")
    }
    return val
  }

  /**
   * Retrieves head or null
   */
  peek(): T | null {
    return this.head?.value ?? null
  }

  /**
   * Retrieves head (throws if empty)
   */
  element(): T {
    const val = this.peek()
    if (val === null) {
      throw new Error("Queue is empty")
    }
    return val
  }

  /* ---------- Utility ---------- */

  size(): number {
    return this.length
  }

  isEmpty(): boolean {
    return this.length === 0
  }

  clear(): void {
    this.head = this.tail = null
    this.length = 0
  }

  contains(value: T): boolean {
    let curr = this.head
    while (curr) {
      if (curr.value === value) return true
      curr = curr.next
    }
    return false
  }

  toArray(): T[] {
    const result: T[] = []
    let curr = this.head
    while (curr) {
      result.push(curr.value)
      curr = curr.next
    }
    return result
  }

  forEach(fn: (value: T) => void): void {
    let curr = this.head
    while (curr) {
      fn(curr.value)
      curr = curr.next
    }
  }

  iterator(): Iterator<T> {
    return new QueueIterator(this.head)
  }

  /* ================= Iterable ================= */

  [Symbol.iterator](): Iterator<T> {
    return this.iterator()
  }
}


// 🔥 NEXT NATURAL UPGRADES

// 1️⃣ Deque<T> (double-ended queue)
// 2️⃣ BlockingQueue<T> (async / thread-safe)
// 3️⃣ Bounded queue
// 4️⃣ Visualizer step emitter
// 5️⃣ Stream-style operations

// If you want, I can next:

// Convert this into Deque

// Add Thread-safe Queue

// Add Async Queue (Promise-based)

// Integrate with Visualizer

// Make Queue iterable with for..of

// Just tell me 👌