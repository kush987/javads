import { Sorter, SortUtils } from "./Sort"
import { Comparator } from "@javads/core"

export class MergeSort<T> implements Sorter<T> {
  sort(arr: T[], cmp?: Comparator<T>): T[] {
    const c = SortUtils.comparator(cmp)
    const a = [...arr]
    this.mergeSort(a, 0, a.length - 1, c)
    return a
  }

  private mergeSort(a: T[], l: number, r: number, c: Comparator<T>) {
    if (l >= r) return
    const m = Math.floor((l + r) / 2)
    this.mergeSort(a, l, m, c)
    this.mergeSort(a, m + 1, r, c)
    this.merge(a, l, m, r, c)
  }

  private merge(a: T[], l: number, m: number, r: number, c: Comparator<T>) {
    const left = a.slice(l, m + 1)
    const right = a.slice(m + 1, r + 1)
    let i = 0, j = 0, k = l
    while (i < left.length && j < right.length) {
      if (c.compare(left[i], right[j]) <= 0) {
        a[k++] = left[i++]
      } else {
        a[k++] = right[j++]
      }
    }
    while (i < left.length) a[k++] = left[i++]
    while (j < right.length) a[k++] = right[j++]
  }
}
