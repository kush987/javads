/**
 * Java-style HashMap implementation using Separate Chaining
 *
 * Time Complexity:
 *  - put/get/remove: O(1) average, O(n) worst
 *  - resize: O(n)
 */

import { Iterator } from "../iteration/Iterator"

class Entry<K, V> {
  constructor(
    public key: K,
    public value: V,
    public next: Entry<K, V> | null = null
  ) {}
}

class HashMapIterator<K, V> implements Iterator<Entry<K, V>> {
  private bucketIndex = 0
  private current: Entry<K, V> | null = null
  private buckets: Array<Entry<K, V> | null>
  private capacity: number

  constructor(buckets: Array<Entry<K, V> | null>, capacity: number) {
    this.buckets = buckets
    this.capacity = capacity
    this.advance()
  }

  hasNext(): boolean {
    return this.current !== null
  }

  next(): Entry<K, V> {
    if (!this.current) {
      throw new Error("No such element")
    }
    const entry = this.current
    this.current = this.current.next
    if (!this.current) {
      this.advance()
    }
    return entry
  }

  private advance(): void {
    while (this.bucketIndex < this.capacity) {
      const bucket = this.buckets[this.bucketIndex++]
      if (bucket) {
        this.current = bucket
        return
      }
    }
    this.current = null
  }
}

export class HashMap<K, V> {
  private buckets: Array<Entry<K, V> | null>
  private capacity: number
  private sizeCount = 0
  private readonly loadFactor = 0.75
  private readonly minCapacity = 16

  constructor(initialCapacity: number = 16) {
    if (initialCapacity < 1) {
      throw new Error("Initial capacity must be positive")
    }
    this.capacity = Math.max(this.minCapacity, this.nextPowerOfTwo(initialCapacity))
    this.buckets = new Array(this.capacity).fill(null)
  }

  /* ================= Hash ================= */

  private hash(key: K): number {
    if (key === null || key === undefined) {
      return 0
    }

    // Fast path for primitives
    if (typeof key === "number") {
      return this.hashNumber(key)
    }
    if (typeof key === "string") {
      return this.hashString(key)
    }
    if (typeof key === "boolean") {
      return key ? 1 : 0
    }

    // For objects, use a more reliable approach
    // Try to use a symbol or WeakMap key if available
    if (typeof key === "object") {
      // Use object identity hash (memory address approximation)
      // This is safer than JSON.stringify which can be slow and fail on circular refs
      return this.hashObject(key)
    }

    // Fallback: convert to string safely
    return this.hashString(String(key))
  }

  private hashNumber(n: number): number {
    // Handle NaN and Infinity
    if (!isFinite(n)) {
      return n === Infinity ? 2147483647 : -2147483648
    }
    // Use bit manipulation for better distribution
    let hash = n | 0
    hash = ((hash >> 16) ^ hash) * 0x45d9f3b
    hash = ((hash >> 16) ^ hash) * 0x45d9f3b
    hash = (hash >> 16) ^ hash
    return Math.abs(hash) % this.capacity
  }

  private hashString(str: string): number {
    let hash = 0
    for (let i = 0; i < str.length; i++) {
      hash = ((hash << 5) - hash + str.charCodeAt(i)) | 0
    }
    return Math.abs(hash) % this.capacity
  }

  private hashObject(obj: object): number {
    // Use object identity - create a stable hash from object properties
    // This is more efficient than JSON.stringify and handles circular refs
    let hash = 0
    try {
      const keys = Object.keys(obj).sort()
      for (const key of keys) {
        const val = (obj as any)[key]
        hash = ((hash << 5) - hash + this.hashString(key)) | 0
        if (val !== null && val !== undefined) {
          const valHash = typeof val === "object" 
            ? this.hashObject(val) 
            : this.hashString(String(val))
          hash = ((hash << 5) - hash + valHash) | 0
        }
      }
    } catch {
      // Fallback for circular references or non-serializable objects
      hash = Object.prototype.toString.call(obj).charCodeAt(0)
    }
    return Math.abs(hash) % this.capacity
  }

  private nextPowerOfTwo(n: number): number {
    if (n <= 1) return 1
    return Math.pow(2, Math.ceil(Math.log2(n)))
  }

  private keysEqual(key1: K, key2: K): boolean {
    // Use SameValueZero equality (like Map)
    if (key1 === key2) return true
    
    // Handle NaN
    if (typeof key1 === "number" && typeof key2 === "number") {
      return isNaN(key1) && isNaN(key2)
    }

    // For objects, do deep equality check
    if (typeof key1 === "object" && typeof key2 === "object" && key1 !== null && key2 !== null) {
      return this.deepEqual(key1, key2)
    }

    return false
  }

  private deepEqual(a: any, b: any): boolean {
    if (a === b) return true
    if (a === null || b === null) return false
    if (typeof a !== "object" || typeof b !== "object") return false

    const keysA = Object.keys(a)
    const keysB = Object.keys(b)
    
    if (keysA.length !== keysB.length) return false

    for (const key of keysA) {
      if (!keysB.includes(key)) return false
      if (!this.deepEqual(a[key], b[key])) return false
    }

    return true
  }

  /* ================= Core APIs ================= */

  put(key: K, value: V): V | null {
    if (key === null || key === undefined) {
      throw new Error("HashMap does not allow null or undefined keys")
    }

    const idx = this.hash(key)
    let node = this.buckets[idx]

    while (node) {
      if (this.keysEqual(node.key, key)) {
        const old = node.value
        node.value = value
        return old
      }
      node = node.next
    }

    this.buckets[idx] = new Entry(key, value, this.buckets[idx])
    this.sizeCount++

    if (this.sizeCount / this.capacity >= this.loadFactor) {
      this.resize()
    }

    return null
  }

  get(key: K): V | null {
    if (key === null || key === undefined) {
      return null
    }

    let node = this.buckets[this.hash(key)]
    while (node) {
      if (this.keysEqual(node.key, key)) return node.value
      node = node.next
    }
    return null
  }

  remove(key: K): V | null {
    if (key === null || key === undefined) {
      return null
    }

    const idx = this.hash(key)
    let node = this.buckets[idx]
    let prev: Entry<K, V> | null = null

    while (node) {
      if (this.keysEqual(node.key, key)) {
        if (prev) prev.next = node.next
        else this.buckets[idx] = node.next
        this.sizeCount--
        return node.value
      }
      prev = node
      node = node.next
    }
    return null
  }

  /* ================= Java Utilities ================= */

  putIfAbsent(key: K, value: V): V | null {
    const existing = this.get(key)
    if (existing === null) {
      this.put(key, value)
      return null
    }
    return existing
  }

  getOrDefault(key: K, defaultValue: V): V {
    const val = this.get(key)
    return val === null ? defaultValue : val
  }

  containsKey(key: K): boolean {
    return this.get(key) !== null
  }

  containsValue(value: V): boolean {
    for (const bucket of this.buckets) {
      let node = bucket
      while (node) {
        if (node.value === value) return true
        node = node.next
      }
    }
    return false
  }

  /* ================= Views ================= */

  keySet(): K[] {
    const keys: K[] = []
    for (const bucket of this.buckets) {
      let node = bucket
      while (node) {
        keys.push(node.key)
        node = node.next
      }
    }
    return keys
  }

  values(): V[] {
    const values: V[] = []
    for (const bucket of this.buckets) {
      let node = bucket
      while (node) {
        values.push(node.value)
        node = node.next
      }
    }
    return values
  }

  entrySet(): Array<{ key: K; value: V }> {
    const entries: Array<{ key: K; value: V }> = []
    for (const bucket of this.buckets) {
      let node = bucket
      while (node) {
        entries.push({ key: node.key, value: node.value })
        node = node.next
      }
    }
    return entries
  }

  /* ================= State ================= */

  size(): number {
    return this.sizeCount
  }

  isEmpty(): boolean {
    return this.sizeCount === 0
  }

  clear(): void {
    this.buckets = new Array(this.capacity).fill(null)
    this.sizeCount = 0
  }

  /* ================= Iterator ================= */

  iterator(): Iterator<Entry<K, V>> {
    return new HashMapIterator(this.buckets, this.capacity)
  }

  /* ================= Resize ================= */

  private resize(): void {
    const oldBuckets = this.buckets
    const oldCapacity = this.capacity
    this.capacity *= 2
    this.buckets = new Array(this.capacity).fill(null)
    this.sizeCount = 0

    // Optimized resize: directly rehash entries without calling put()
    // This avoids recursive put() calls and recalculations
    for (const bucket of oldBuckets) {
      let node = bucket
      while (node) {
        const next = node.next
        const newIdx = this.hash(node.key)
        node.next = this.buckets[newIdx]
        this.buckets[newIdx] = node
        this.sizeCount++
        node = next
      }
    }
  }
}


// 🔥 NEXT POWER UPGRADES

// 1️⃣ Iterator (Iterator<Entry<K,V>>)
// 2️⃣ Treeify buckets (Red-Black Tree like Java 8)
// 3️⃣ Thread-safe ConcurrentHashMap
// 4️⃣ Visualizer hooks
// 5️⃣ Custom HashStrategy<K>

// If you want, next I can implement Iterator support, ConcurrentHashMap, or Tree-backed buckets — just say the word 🚀