import { Sorter, SortUtils } from "./Sort"
import { Comparator } from "@javads/core"

export class QuickSort<T> implements Sorter<T> {
  sort(arr: T[], cmp?: Comparator<T>): T[] {
    const a = [...arr]
    const c = SortUtils.comparator(cmp)
    this.qs(a, 0, a.length - 1, c)
    return a
  }

  private qs(a: T[], l: number, r: number, c: Comparator<T>) {
    if (l >= r) return
    const p = this.partition(a, l, r, c)
    this.qs(a, l, p - 1, c)
    this.qs(a, p + 1, r, c)
  }

  private partition(a: T[], l: number, r: number, c: Comparator<T>): number {
    const pivot = a[r]
    let i = l
    for (let j = l; j < r; j++) {
      if (c.compare(a[j], pivot) < 0) {
        SortUtils.swap(a, i, j)
        i++
      }
    }
    SortUtils.swap(a, i, r)
    return i
  }
}
