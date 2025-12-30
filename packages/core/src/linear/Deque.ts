/**
 * Java-style Deque implementation using Doubly Linked List
 *
 * Time Complexity:
 *  - add/remove/peek first/last: O(1)
 *  - contains: O(n)
 */

class DequeNode<T> {
  constructor(
    public value: T,
    public prev: DequeNode<T> | null = null,
    public next: DequeNode<T> | null = null
  ) {}
}

/* ================= Iterator ================= */

interface Iterator<T> {
  hasNext(): boolean
  next(): T
}

class ForwardIterator<T> implements Iterator<T> {
  private current: DequeNode<T> | null

  constructor(head: DequeNode<T> | null) {
    this.current = head
  }

  hasNext(): boolean {
    return this.current !== null
  }

  next(): T {
    if (!this.current) throw new Error("No such element")
    const val = this.current.value
    this.current = this.current.next
    return val
  }
}

class ReverseIterator<T> implements Iterator<T> {
  private current: DequeNode<T> | null

  constructor(tail: DequeNode<T> | null) {
    this.current = tail
  }

  hasNext(): boolean {
    return this.current !== null
  }

  next(): T {
    if (!this.current) throw new Error("No such element")
    const val = this.current.value
    this.current = this.current.prev
    return val
  }
}

/* ================= Deque ================= */

export class Deque<T> {
  private head: DequeNode<T> | null = null
  private tail: DequeNode<T> | null = null
  private length = 0

  /* ---------- Add ---------- */

  addFirst(value: T): void {
    if (!this.offerFirst(value)) {
      throw new Error("Deque full")
    }
  }

  addLast(value: T): void {
    if (!this.offerLast(value)) {
      throw new Error("Deque full")
    }
  }

  offerFirst(value: T): boolean {
    const node = new DequeNode(value)

    if (!this.head) {
      this.head = this.tail = node
    } else {
      node.next = this.head
      this.head.prev = node
      this.head = node
    }

    this.length++
    return true
  }

  offerLast(value: T): boolean {
    const node = new DequeNode(value)

    if (!this.tail) {
      this.head = this.tail = node
    } else {
      node.prev = this.tail
      this.tail.next = node
      this.tail = node
    }

    this.length++
    return true
  }

  /* ---------- Remove ---------- */

  removeFirst(): T {
    const val = this.pollFirst()
    if (val === null) throw new Error("Deque is empty")
    return val
  }

  removeLast(): T {
    const val = this.pollLast()
    if (val === null) throw new Error("Deque is empty")
    return val
  }

  pollFirst(): T | null {
    if (!this.head) return null

    const val = this.head.value
    this.head = this.head.next

    if (this.head) this.head.prev = null
    else this.tail = null

    this.length--
    return val
  }

  pollLast(): T | null {
    if (!this.tail) return null

    const val = this.tail.value
    this.tail = this.tail.prev

    if (this.tail) this.tail.next = null
    else this.head = null

    this.length--
    return val
  }

  /* ---------- Peek ---------- */

  getFirst(): T {
    if (!this.head) throw new Error("Deque is empty")
    return this.head.value
  }

  getLast(): T {
    if (!this.tail) throw new Error("Deque is empty")
    return this.tail.value
  }

  peekFirst(): T | null {
    return this.head?.value ?? null
  }

  peekLast(): T | null {
    return this.tail?.value ?? null
  }

  /* ---------- Stack Semantics ---------- */

  push(value: T): void {
    this.addFirst(value)
  }

  pop(): T {
    return this.removeFirst()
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
    return new ForwardIterator(this.head)
  }

  descendingIterator(): Iterator<T> {
    return new ReverseIterator(this.tail)
  }
}

// 🔥 NEXT POWER UPGRADES

// 1️⃣ Thread-safe SynchronizedDeque
// 2️⃣ Bounded Deque
// 3️⃣ Circular Array Deque (ArrayDeque)
// 4️⃣ Visualizer hooks
// 5️⃣ Async Deque (producer/consumer)

// If you want, next I can implement ArrayDeque (circular buffer) or thread-safe Deque — just tell me 🚀
