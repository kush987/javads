import { Iterator } from "./Iterator"

/**
 * Java-style Iterable interface
 *
 * Any collection implementing this can be traversed
 * using iterators and algorithms
 */
export interface Iterable<T> {
  /**
   * Returns an iterator over elements of type T
   */
  iterator(): Iterator<T>
}
