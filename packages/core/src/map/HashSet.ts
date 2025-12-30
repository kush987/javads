/**
 * Java-style HashSet implementation backed by HashMap
 *
 * Time Complexity:
 *  - add/remove/contains: O(1) average
 *  - iteration: O(n)
 */

import { HashMap } from "./HashMap"

/* ================= Iterator ================= */

interface Iterator<T> {
  hasNext(): boolean
  next(): T
}

class HashSetIterator<T> implements Iterator<T> {
  private index = 0
  private elements: T[]

  constructor(elements: T[]) {
    this.elements = elements
  }

  hasNext(): boolean {
    return this.index < this.elements.length
  }

  next(): T {
    if (!this.hasNext()) {
      throw new Error("No such element")
    }
    return this.elements[this.index++]
  }
}

/* ================= HashSet ================= */

export class HashSet<T> {
  private static readonly PRESENT = true
  private map: HashMap<T, boolean>

  constructor(initialElements?: Iterable<T>) {
    this.map = new HashMap<T, boolean>()

    if (initialElements) {
      for (const e of initialElements) {
        this.add(e)
      }
    }
  }

  /* ---------- Core APIs ---------- */

  add(value: T): boolean {
    if (this.map.containsKey(value)) return false
    this.map.put(value, HashSet.PRESENT)
    return true
  }

  remove(value: T): boolean {
    return this.map.remove(value) !== null
  }

  contains(value: T): boolean {
    return this.map.containsKey(value)
  }

  /* ---------- Bulk Operations ---------- */

  addAll(values: Iterable<T>): boolean {
    let modified = false
    for (const v of values) {
      if (this.add(v)) modified = true
    }
    return modified
  }

  removeAll(values: Iterable<T>): boolean {
    let modified = false
    for (const v of values) {
      if (this.remove(v)) modified = true
    }
    return modified
  }

  retainAll(values: Iterable<T>): boolean {
    const keep = new HashSet<T>(values)
    let modified = false

    for (const v of this.toArray()) {
      if (!keep.contains(v)) {
        this.remove(v)
        modified = true
      }
    }
    return modified
  }

  containsAll(values: Iterable<T>): boolean {
    for (const v of values) {
      if (!this.contains(v)) return false
    }
    return true
  }

  /* ---------- Utility ---------- */

  size(): number {
    return this.map.size()
  }

  isEmpty(): boolean {
    return this.map.isEmpty()
  }

  clear(): void {
    this.map.clear()
  }

  toArray(): T[] {
    return this.map.keySet()
  }

  forEach(fn: (value: T) => void): void {
    for (const v of this.toArray()) {
      fn(v)
    }
  }

  iterator(): Iterator<T> {
    return new HashSetIterator(this.toArray())
  }
}

// 🔥 NEXT POWER UPGRADES

// 1️⃣ LinkedHashSet (insertion-order)
// 2️⃣ TreeSet (sorted set)
// 3️⃣ Thread-safe ConcurrentHashSet
// 4️⃣ Visualizer hooks
// 5️⃣ Immutable HashSet

// If you want, next I can implement LinkedHashSet or TreeSet (Red-Black Tree) — just tell me 🚀
