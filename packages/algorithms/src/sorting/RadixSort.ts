export class RadixSort {
  static sort(arr: number[]): number[] {
    const max = Math.max(...arr)
    let exp = 1
    let res = [...arr]

    while (Math.floor(max / exp) > 0) {
      res = this.countingSort(res, exp)
      exp *= 10
    }
    return res
  }

  private static countingSort(arr: number[], exp: number): number[] {
    const output = new Array(arr.length)
    const count = new Array(10).fill(0)

    for (const n of arr) count[Math.floor(n / exp) % 10]++
    for (let i = 1; i < 10; i++) count[i] += count[i - 1]

    for (let i = arr.length - 1; i >= 0; i--) {
      const idx = Math.floor(arr[i] / exp) % 10
      output[--count[idx]] = arr[i]
    }
    return output
  }
}
