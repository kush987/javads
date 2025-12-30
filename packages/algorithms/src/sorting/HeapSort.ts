import { Sorter } from "./Sort"
import { PriorityQueue, Comparator } from "@javads/core"

export class HeapSort<T> implements Sorter<T> {
  sort(arr: T[], cmp?: Comparator<T>): T[] {
    const pq = new PriorityQueue<T>(cmp)
    arr.forEach(v => pq.offer(v))
    const res: T[] = []
    while (!pq.isEmpty()) res.push(pq.poll()!)
    return res
  }
}
