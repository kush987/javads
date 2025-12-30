/**
 * Java-style LinkedList implementation
 * Implements List + Deque semantics
 *
 * Time Complexity:
 *  - add/remove first/last: O(1)
 *  - get/set/index/remove(index): O(n)
 */

class LinkedListNode<T> {
  constructor(
    public value: T,
    public prev: LinkedListNode<T> | null = null,
    public next: LinkedListNode<T> | null = null
  ) {}
}

/* ================= Iterator ================= */

interface Iterator<T> {
  hasNext(): boolean
  next(): T
}

class ForwardIterator<T> implements Iterator<T> {
  private current: LinkedListNode<T> | null

  constructor(head: LinkedListNode<T> | null) {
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
  private current: LinkedListNode<T> | null

  constructor(tail: LinkedListNode<T> | null) {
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

/* ================= LinkedList ================= */

export class LinkedList<T> {
  private head: LinkedListNode<T> | null = null
  private tail: LinkedListNode<T> | null = null
  private length = 0

  /* ---------- Core List APIs ---------- */

  add(value: T): boolean {
    this.addLast(value)
    return true
  }

  addAt(index: number, value: T): void {
    if (!Number.isInteger(index) || index < 0 || index > this.length) {
      throw new Error(`Index out of bounds: ${index} (size: ${this.length})`)
    }

    if (index === 0) {
      this.addFirst(value)
      return
    }

    if (index === this.length) {
      this.addLast(value)
      return
    }

    const curr = this.getNode(index)
    if (!curr) {
      throw new Error(`Failed to get node at index ${index}`)
    }

    const node = new LinkedListNode(value, curr.prev, curr)

    if (curr.prev) {
      curr.prev.next = node
    }
    curr.prev = node
    this.length++
  }

  get(index: number): T {
    const node = this.getNode(index)
    if (!node) {
      throw new Error(`Index out of bounds: ${index} (size: ${this.length})`)
    }
    return node.value
  }

  set(index: number, value: T): T {
    const node = this.getNode(index)
    if (!node) {
      throw new Error(`Index out of bounds: ${index} (size: ${this.length})`)
    }
    const old = node.value
    node.value = value
    return old
  }

  removeAt(index: number): T {
    const node = this.getNode(index)
    return this.unlink(node!)
  }

  remove(value: T): boolean {
    let curr = this.head
    while (curr) {
      if (curr.value === value) {
        this.unlink(curr)
        return true
      }
      curr = curr.next
    }
    return false
  }

  /* ---------- Deque APIs ---------- */

  addFirst(value: T): void {
    const node = new LinkedListNode(value, null, this.head)
    if (!this.head) {
      this.head = this.tail = node
    } else {
      this.head.prev = node
      this.head = node
    }
    this.length++
  }

  addLast(value: T): void {
    const node = new LinkedListNode(value, this.tail, null)
    if (!this.tail) {
      this.head = this.tail = node
    } else {
      this.tail.next = node
      this.tail = node
    }
    this.length++
  }

  offerFirst(value: T): boolean {
    this.addFirst(value)
    return true
  }

  offerLast(value: T): boolean {
    this.addLast(value)
    return true
  }

  removeFirst(): T {
    if (!this.head) throw new Error("List is empty")
    return this.unlink(this.head)
  }

  removeLast(): T {
    if (!this.tail) throw new Error("List is empty")
    return this.unlink(this.tail)
  }

  pollFirst(): T | null {
    return this.head ? this.unlink(this.head) : null
  }

  pollLast(): T | null {
    return this.tail ? this.unlink(this.tail) : null
  }

  getFirst(): T {
    if (!this.head) throw new Error("List is empty")
    return this.head.value
  }

  getLast(): T {
    if (!this.tail) throw new Error("List is empty")
    return this.tail.value
  }

  peekFirst(): T | null {
    return this.head?.value ?? null
  }

  peekLast(): T | null {
    return this.tail?.value ?? null
  }

  /* ---------- Stack APIs ---------- */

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
    return this.indexOf(value) !== -1
  }

  indexOf(value: T): number {
    let idx = 0
    let curr = this.head
    while (curr) {
      if (curr.value === value) return idx
      curr = curr.next
      idx++
    }
    return -1
  }

  lastIndexOf(value: T): number {
    let idx = this.length - 1
    let curr = this.tail
    while (curr) {
      if (curr.value === value) return idx
      curr = curr.prev
      idx--
    }
    return -1
  }

  toArray(): T[] {
    const arr: T[] = []
    let curr = this.head
    while (curr) {
      arr.push(curr.value)
      curr = curr.next
    }
    return arr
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

  /* ---------- Internals ---------- */

  private getNode(index: number): LinkedListNode<T> | null {
    if (!Number.isInteger(index) || index < 0 || index >= this.length) {
      return null
    }

    let curr: LinkedListNode<T> | null
    if (index < this.length / 2) {
      curr = this.head
      for (let i = 0; i < index && curr; i++) {
        curr = curr.next
      }
    } else {
      curr = this.tail
      for (let i = this.length - 1; i > index && curr; i--) {
        curr = curr.prev
      }
    }
    return curr
  }

  private unlink(node: LinkedListNode<T>): T {
    const val = node.value

    if (node.prev) node.prev.next = node.next
    else this.head = node.next

    if (node.next) node.next.prev = node.prev
    else this.tail = node.prev

    this.length--
    return val
  }
}

// 🔥 NEXT POWER MOVES

// 1️⃣ ListIterator (bi-directional)
// 2️⃣ Thread-safe SynchronizedLinkedList
// 3️⃣ Circular LinkedList
// 4️⃣ Visualizer hooks
// 5️⃣ Immutable LinkedList

// If you want ListIterator or ConcurrentLinkedList, say the word — we’ll level it up 🚀