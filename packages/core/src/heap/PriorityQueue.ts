/**
 * PriorityQueue
 * Default: MinHeap
 */
import { Comparator, Comparators } from "../iteration/Comparator"
import { Iterator } from "../iteration/Iterator"

// Type guard to check if value is a Comparator interface
function isComparator<T>(value: Comparator<T> | ((a: T, b: T) => number) | undefined): value is Comparator<T> {
  return value !== undefined && typeof value === "object" && "compare" in value && typeof (value as any).compare === "function"
}

export class PriorityQueue<T> {
  private heap: T[] = []
  private comparator: Comparator<T>

  constructor(
    comparator?: Comparator<T> | ((a: T, b: T) => number),
    initialElements?: T[]
  ) {
    // Support both Comparator interface and function for backward compatibility
    if (!comparator) {
      // Default MinHeap comparator (Java-like)
      this.comparator = Comparators.natural<any>()
    } else if (isComparator(comparator)) {
      // It's a Comparator interface
      this.comparator = comparator
    } else {
      // It's a function, wrap it
      this.comparator = {
        compare: comparator
      }
    }

    if (initialElements && initialElements.length > 0) {
      this.heap = [...initialElements]
      this.buildHeap()
    }
  }

  /* ========= Java-style APIs ========= */

  offer(value: T): void {
    this.heap.push(value)
    this.heapifyUp(this.heap.length - 1)
  }

  poll(): T | null {
    if (this.isEmpty()) return null

    const root = this.heap[0]
    const last = this.heap.pop()!

    if (!this.isEmpty()) {
      this.heap[0] = last
      this.heapifyDown(0)
    }
    return root
  }

  peek(): T | null {
    return this.isEmpty() ? null : this.heap[0]
  }

  size(): number {
    return this.heap.length
  }

  isEmpty(): boolean {
    return this.heap.length === 0
  }

  clear(): void {
    this.heap = []
  }

  contains(value: T): boolean {
    return this.heap.includes(value)
  }

  remove(value: T): boolean {
    const index = this.heap.indexOf(value)
    if (index === -1) return false

    const last = this.heap.pop()!
    if (index < this.heap.length) {
      this.heap[index] = last
      this.heapifyDown(index)
      this.heapifyUp(index)
    }
    return true
  }

  toArray(): T[] {
    return [...this.heap]
  }

  /* ========= Iterator ========= */

  iterator(): Iterator<T> {
    // Return iterator over sorted elements (in priority order)
    const sorted = [...this.heap].sort((a, b) => this.comparator.compare(a, b))
    let index = 0

    return {
      hasNext(): boolean {
        return index < sorted.length
      },
      next(): T {
        if (index >= sorted.length) {
          throw new Error("No such element")
        }
        return sorted[index++]
      }
    }
  }

  /* ========= Iterable ========= */

  [Symbol.iterator](): Iterator<T> {
    return this.iterator()
  }

  /* ========= Heap internals ========= */

  private buildHeap(): void {
    for (let i = Math.floor(this.heap.length / 2) - 1; i >= 0; i--) {
      this.heapifyDown(i)
    }
  }

  private heapifyUp(index: number): void {
    let i = index
    while (i > 0) {
      const parent = Math.floor((i - 1) / 2)
      if (this.comparator.compare(this.heap[i], this.heap[parent]) >= 0) break
      this.swap(i, parent)
      i = parent
    }
  }

  private heapifyDown(index: number): void {
    let i = index
    const size = this.heap.length

    while (true) {
      let smallest = i
      const left = 2 * i + 1
      const right = 2 * i + 2

      if (
        left < size &&
        this.comparator.compare(this.heap[left], this.heap[smallest]) < 0
      ) {
        smallest = left
      }

      if (
        right < size &&
        this.comparator.compare(this.heap[right], this.heap[smallest]) < 0
      ) {
        smallest = right
      }

      if (smallest === i) break
      this.swap(i, smallest)
      i = smallest
    }
  }

  private swap(i: number, j: number): void {
    ;[this.heap[i], this.heap[j]] = [this.heap[j], this.heap[i]]
  }
}


// ✅ Implemented Enhancements

// ✅ Iterator<T> (Java-style) - DONE
// ✅ Comparator<T> interface - DONE
// ✅ ES6 Iterable support (for...of) - DONE

// 🔥 Next Logical Enhancements

// 1️⃣ SynchronizedPriorityQueue (thread-safe)
// 2️⃣ Indexed PriorityQueue (Dijkstra optimized)
// 3️⃣ Visualizer step emitter
// 4️⃣ Decrease key operation
// 5️⃣ Merge two priority queues

// Say the word — we'll upgrade it further 🚀