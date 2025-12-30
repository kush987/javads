export class CountingSort {
  static sort(arr: number[]): number[] {
    if (arr.length === 0) return []

    const min = Math.min(...arr)
    const max = Math.max(...arr)
    const count = new Array(max - min + 1).fill(0)

    for (const n of arr) count[n - min]++

    const res: number[] = []
    for (let i = 0; i < count.length; i++) {
      while (count[i]--) res.push(i + min)
    }
    return res
  }
}
