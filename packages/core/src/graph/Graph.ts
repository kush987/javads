/**
 * Java-style Graph implementation (Adjacency List)
 *
 * Time Complexity:
 *  - addVertex / addEdge: O(1)
 *  - BFS / DFS: O(V + E)
 *  - Dijkstra: O((V + E) log V)
 */

type Edge<T> = { to: T; weight: number }

export class Graph<T> {
  private adj: Map<T, Edge<T>[]> = new Map()

  constructor(
    private directed = false
  ) {}

  /* ================= Vertex ================= */

  addVertex(v: T): void {
    if (!this.adj.has(v)) {
      this.adj.set(v, [])
    }
  }

  removeVertex(v: T): void {
    this.adj.delete(v)
    for (const edges of this.adj.values()) {
      const idx = edges.findIndex(e => e.to === v)
      if (idx !== -1) edges.splice(idx, 1)
    }
  }

  hasVertex(v: T): boolean {
    return this.adj.has(v)
  }

  /* ================= Edge ================= */

  addEdge(from: T, to: T, weight = 1): void {
    if (from === null || from === undefined || to === null || to === undefined) {
      throw new Error("Graph vertices cannot be null or undefined")
    }
    if (!isFinite(weight) || weight < 0) {
      throw new Error(`Invalid edge weight: ${weight}. Must be a non-negative finite number`)
    }

    this.addVertex(from)
    this.addVertex(to)

    const fromEdges = this.adj.get(from)
    if (fromEdges) {
      fromEdges.push({ to, weight })
    }

    if (!this.directed) {
      const toEdges = this.adj.get(to)
      if (toEdges) {
        toEdges.push({ to: from, weight })
      }
    }
  }

  removeEdge(from: T, to: T): boolean {
    const fromEdges = this.adj.get(from)
    if (!fromEdges) return false

    const fromIdx = fromEdges.findIndex(e => e.to === to)
    if (fromIdx === -1) return false

    fromEdges.splice(fromIdx, 1)

    if (!this.directed) {
      const toEdges = this.adj.get(to)
      if (toEdges) {
        const toIdx = toEdges.findIndex(e => e.to === from)
        if (toIdx !== -1) {
          toEdges.splice(toIdx, 1)
        }
      }
    }
    return true
  }

  hasEdge(from: T, to: T): boolean {
    return !!this.adj.get(from)?.some(e => e.to === to)
  }

  /* ================= Access ================= */

  neighbors(v: T): T[] {
    return this.adj.get(v)?.map(e => e.to) ?? []
  }

  getEdges(v: T): Edge<T>[] {
    return this.adj.get(v) ?? []
  }

  getVertices(): T[] {
    return [...this.adj.keys()]
  }

  size(): number {
    return this.adj.size
  }

  clear(): void {
    this.adj.clear()
  }

  /* ================= Traversals ================= */

  bfs(start: T): T[] {
    if (!this.hasVertex(start)) {
      throw new Error(`Vertex ${start} does not exist in graph`)
    }

    const visited = new Set<T>()
    const result: T[] = []
    // Use efficient queue implementation (index-based instead of shift())
    const queue: T[] = []
    let queueIndex = 0

    visited.add(start)
    queue.push(start)

    while (queueIndex < queue.length) {
      const v = queue[queueIndex++]
      result.push(v)

      for (const { to } of this.getEdges(v)) {
        if (!visited.has(to)) {
          visited.add(to)
          queue.push(to)
        }
      }
    }
    return result
  }

  dfs(start: T): T[] {
    const visited = new Set<T>()
    const result: T[] = []

    const dfsRec = (v: T) => {
      visited.add(v)
      result.push(v)

      for (const { to } of this.getEdges(v)) {
        if (!visited.has(to)) dfsRec(to)
      }
    }

    dfsRec(start)
    return result
  }

  dfsIterative(start: T): T[] {
    const visited = new Set<T>()
    const stack = [start]
    const result: T[] = []

    while (stack.length) {
      const v = stack.pop()!
      if (visited.has(v)) continue

      visited.add(v)
      result.push(v)

      for (const { to } of this.getEdges(v)) {
        if (!visited.has(to)) stack.push(to)
      }
    }
    return result
  }

  /* ================= Cycle Detection ================= */

  hasCycleUndirected(): boolean {
    const visited = new Set<T>()

    const dfs = (v: T, parent: T | null): boolean => {
      visited.add(v)

      for (const { to } of this.getEdges(v)) {
        if (!visited.has(to)) {
          if (dfs(to, v)) return true
        } else if (to !== parent) {
          return true
        }
      }
      return false
    }

    for (const v of this.getVertices()) {
      if (!visited.has(v) && dfs(v, null)) return true
    }
    return false
  }

  hasCycleDirected(): boolean {
    const visited = new Set<T>()
    const recStack = new Set<T>()

    const dfs = (v: T): boolean => {
      visited.add(v)
      recStack.add(v)

      for (const { to } of this.getEdges(v)) {
        if (!visited.has(to) && dfs(to)) return true
        if (recStack.has(to)) return true
      }

      recStack.delete(v)
      return false
    }

    for (const v of this.getVertices()) {
      if (!visited.has(v) && dfs(v)) return true
    }
    return false
  }

  /* ================= Topological Sort ================= */

  topologicalSort(): T[] {
    const visited = new Set<T>()
    const stack: T[] = []

    const dfs = (v: T) => {
      visited.add(v)
      for (const { to } of this.getEdges(v)) {
        if (!visited.has(to)) dfs(to)
      }
      stack.push(v)
    }

    for (const v of this.getVertices()) {
      if (!visited.has(v)) dfs(v)
    }
    return stack.reverse()
  }

  /* ================= Shortest Path ================= */

  shortestPathUnweighted(start: T): Map<T, number> {
    const dist = new Map<T, number>()
    const queue: T[] = [start]

    dist.set(start, 0)

    while (queue.length) {
      const v = queue.shift()!
      for (const { to } of this.getEdges(v)) {
        if (!dist.has(to)) {
          dist.set(to, dist.get(v)! + 1)
          queue.push(to)
        }
      }
    }
    return dist
  }

  dijkstra(start: T): Map<T, number> {
    const dist = new Map<T, number>()
    const pq: [T, number][] = []

    for (const v of this.getVertices()) {
      dist.set(v, Infinity)
    }

    dist.set(start, 0)
    pq.push([start, 0])

    while (pq.length) {
      pq.sort((a, b) => a[1] - b[1])
      const [v] = pq.shift()!

      for (const { to, weight } of this.getEdges(v)) {
        const newDist = dist.get(v)! + weight
        if (newDist < dist.get(to)!) {
          dist.set(to, newDist)
          pq.push([to, newDist])
        }
      }
    }
    return dist
  }

  /* ================= Utility ================= */

  toAdjacencyList(): Map<T, T[]> {
    const map = new Map<T, T[]>()
    for (const [v, edges] of this.adj) {
      map.set(v, edges.map(e => e.to))
    }
    return map
  }
}

/**
 * Disjoint Set (Union-Find) Data Structure
 * Used for efficient union and find operations
 */
export class DisjointSet<T> {
  private parent: Map<T, T> = new Map()
  private rank: Map<T, number> = new Map()
  private setsCount = 0

  /**
   * Creates a new set containing the element
   */
  makeSet(x: T): void {
    if (!this.parent.has(x)) {
      this.parent.set(x, x)
      this.rank.set(x, 0)
      this.setsCount++
    }
  }

  /**
   * Finds the representative of the set containing x
   * Uses path compression for optimization
   */
  find(x: T): T {
    if (!this.parent.has(x)) {
      this.makeSet(x)
    }

    if (this.parent.get(x) !== x) {
      // Path compression
      this.parent.set(x, this.find(this.parent.get(x)!))
    }
    return this.parent.get(x)!
  }

  /**
   * Unions the sets containing x and y
   * Uses union by rank for optimization
   */
  union(x: T, y: T): boolean {
    const rootX = this.find(x)
    const rootY = this.find(y)

    if (rootX === rootY) {
      return false // Already in same set
    }

    const rankX = this.rank.get(rootX) ?? 0
    const rankY = this.rank.get(rootY) ?? 0

    // Union by rank
    if (rankX < rankY) {
      this.parent.set(rootX, rootY)
    } else if (rankX > rankY) {
      this.parent.set(rootY, rootX)
    } else {
      this.parent.set(rootY, rootX)
      this.rank.set(rootX, rankX + 1)
    }

    this.setsCount--
    return true
  }

  /**
   * Checks if x and y are in the same set
   */
  connected(x: T, y: T): boolean {
    return this.find(x) === this.find(y)
  }

  /**
   * Returns the number of disjoint sets
   */
  getSetsCount(): number {
    return this.setsCount
  }

  /**
   * Resets the disjoint set
   */
  clear(): void {
    this.parent.clear()
    this.rank.clear()
    this.setsCount = 0
  }
}

// 🔥 NEXT POWER MOVES

// 1️⃣ DisjointSet (Union-Find)
// 2️⃣ Minimum Spanning Tree (Kruskal / Prim)
// 3️⃣ Bellman-Ford
// 4️⃣ Floyd-Warshall
// 5️⃣ Visualizer step-by-step graph animations

// If you want MST or Union-Find next, say the word — you’re now at system-design + competitive-programming level 🚀
