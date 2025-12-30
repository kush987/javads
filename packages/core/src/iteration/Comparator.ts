/**
 * Java-style Comparator interface
 *
 * Used for ordering elements in trees, heaps, sorting
 */
export interface Comparator<T> {
  /**
   * Compares two objects
   * @returns negative if a < b, zero if equal, positive if a > b
   */
  compare(a: T, b: T): number
}

/* ================= Utility Comparators ================= */

export class Comparators {
  /**
   * Natural ordering comparator (numbers, strings)
   */
  static natural<T extends number | string>(): Comparator<T> {
    return {
      compare(a: T, b: T): number {
        if (a < b) return -1
        if (a > b) return 1
        return 0
      }
    }
  }

  /**
   * Reverse ordering
   */
  static reverse<T>(comparator: Comparator<T>): Comparator<T> {
    return {
      compare(a: T, b: T): number {
        return comparator.compare(b, a)
      }
    }
  }

  /**
   * Null-safe comparator (nulls first)
   */
  static nullsFirst<T>(comparator: Comparator<T>): Comparator<T | null> {
    return {
      compare(a: T | null, b: T | null): number {
        if (a === null && b === null) return 0
        if (a === null) return -1
        if (b === null) return 1
        return comparator.compare(a, b)
      }
    }
  }

  /**
   * Null-safe comparator (nulls last)
   */
  static nullsLast<T>(comparator: Comparator<T>): Comparator<T | null> {
    return {
      compare(a: T | null, b: T | null): number {
        if (a === null && b === null) return 0
        if (a === null) return 1
        if (b === null) return -1
        return comparator.compare(a, b)
      }
    }
  }

  /**
   * Create comparator from key extractor (like Java Comparator.comparing)
   */
  static comparing<T, U extends number | string>(
    extractor: (obj: T) => U
  ): Comparator<T> {
    return {
      compare(a: T, b: T): number {
        const va = extractor(a)
        const vb = extractor(b)
        if (va < vb) return -1
        if (va > vb) return 1
        return 0
      }
    }
  }
}



// 🔥 WHAT THIS ENABLES NEXT

// Because you now have these core abstractions, you can:

// 1️⃣ Make all DS generic & interoperable
// 2️⃣ Add TreeMap / TreeSet easily
// 3️⃣ Add Stream-like APIs
// 4️⃣ Add Fail-fast iterators
// 5️⃣ Add Visualizer hooks at interface level

// 🚀 Next Recommended Step

// If you want, I can next:

// Refactor all DS to implement Iterable<T>

// Add fail-fast modCount logic

// Implement TreeMap / TreeSet

// Add Java Stream-style operations

// Add collection utilities (Collections.sort, etc.)

// Just tell me what to do next — you’re now building a JDK-level collections framework 🔥