import { Sorter, SortUtils } from "./Sort"
import { Comparator } from "@javads/core"

export class InsertionSort<T> implements Sorter<T> {
  sort(arr: T[], cmp?: Comparator<T>): T[] {
    const c = SortUtils.comparator(cmp)
    const a = [...arr]

    for (let i = 1; i < a.length; i++) {
      const key = a[i]
      let j = i - 1
      while (j >= 0 && c.compare(a[j], key) > 0) {
        a[j + 1] = a[j]
        j--
      }
      a[j + 1] = key
    }
    return a
  }
}
