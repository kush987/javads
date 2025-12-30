import { Sorter, SortUtils } from "./Sort";
import { Comparator } from "@javads/core";

export class BubbleSort<T> implements Sorter<T> {
  sort(arr: T[], cmp?: Comparator<T>): T[] {
    const c = SortUtils.comparator(cmp)
    const a = [...arr]

    for (let i = 0; i < a.length; i++) {
      let swapped = false
      for (let j = 0; j < a.length - i - 1; j++) {
        if (c.compare(a[j], a[j + 1]) > 0) {
          SortUtils.swap(a, j, j + 1)
          swapped = true
        }
      }
      if (!swapped) break
    }
    return a
  }
}
