import { Comparator, Comparators } from "@javads/core"

/**
 * Common sort interface (Java-style)
 */
export interface Sorter<T> {
  sort(arr: T[], comparator?: Comparator<T>): T[]
}

export class SortUtils {
  static comparator<T>(cmp?: Comparator<T>): Comparator<T> {
    return cmp ?? Comparators.natural<any>()
  }

  static swap<T>(arr: T[], i: number, j: number): void {
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
}

/**
 * Collections utility class (Java-style)
 * Provides static methods for sorting collections
 */
export class Collections {
  /**
   * Sorts the specified list according to the order induced by the specified comparator.
   * If no comparator is provided, uses natural ordering.
   * 
   * @param list - The list to be sorted (modified in-place)
   * @param comparator - Optional comparator for custom ordering
   */
  static sort<T>(list: T[], comparator?: Comparator<T>): void {
    const cmp = SortUtils.comparator(comparator)
    list.sort((a, b) => cmp.compare(a, b))
  }

  /**
   * Returns a new sorted list without modifying the original
   */
  static sorted<T>(list: T[], comparator?: Comparator<T>): T[] {
    const sorted = [...list]
    this.sort(sorted, comparator)
    return sorted
  }

  /**
   * Reverses the order of the elements in the specified list
   */
  static reverse<T>(list: T[]): void {
    list.reverse()
  }

  /**
   * Returns a new reversed list without modifying the original
   */
  static reversed<T>(list: T[]): T[] {
    return [...list].reverse()
  }
}

// 🚀 NEXT POWER MOVES

// 1️⃣ TimSort (Java default)
// 2️⃣ IntroSort (C++ STL)
// 3️⃣ Parallel Sort
// 4️⃣ Visualizer step tracing
// 5️⃣ Collections.sort() wrapper

// If you want TimSort or IntroSort next, say the word — you’re now at standard-library level algorithms
