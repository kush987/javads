import { Sorter, SortUtils } from "./Sort";
import { Comparator } from "@javads/core";

export class SelectionSort<T> implements Sorter<T> {
  sort(arr: T[], cmp?: Comparator<T>): T[] {
    const c = SortUtils.comparator(cmp)
    const a = [...arr]

    for (let i = 0; i < a.length; i++) {
      let min = i
      for (let j = i + 1; j < a.length; j++) {
        if (c.compare(a[j], a[min]) < 0) min = j
      }
      SortUtils.swap(a, i, min)
    }
    return a
  }
}
