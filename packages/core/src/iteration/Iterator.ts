/**
 * Java-style Iterator interface
 *
 * Used by all collections (List, Set, Queue, Deque, Tree)
 */
export interface Iterator<T> {
  /**
   * Returns true if the iteration has more elements
   */
  hasNext(): boolean

  /**
   * Returns the next element in the iteration
   * @throws Error if no element exists
   */
  next(): T

  /**
   * Removes the last element returned by this iterator
   * Optional operation (Java-compatible)
   */
  remove?(): void
}
