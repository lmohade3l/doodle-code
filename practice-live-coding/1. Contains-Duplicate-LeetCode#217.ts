function containsDuplicate(nums: number[]): boolean {
  const temp = new Map()

  for (const item of nums) {
    if (temp.has(item)) return true
    else temp.set(item, 1)
  }

  return false
}

// we can use set and make it more type safe
function containsDuplicate2(nums: number[]): boolean {
  const seen = new Set<number>()

  for (const item of nums) {
    if (seen.has(item)) return true
    seen.add(item)
  }

  return false
}

// is there any number that appears at least k times?
function containsAtLeastK(
  nums: number[],
  k: number
): boolean {
  const temp = new Map<number, number>()

  for (const item of nums) {
    const saved = temp.get(item)
    if (saved) {
      if (saved === k - 1) return true
      temp.set(item, saved + 1)
    }
    else {
      if(k===1) return true
      temp.set(item, 1)
    }
  }

  return false
}

// cleaner code
function containsAtLeastK2(
  nums: number[],
  k: number
): boolean {
  const temp = new Map<number, number>()

  for (const item of nums) {
    const count = (temp.get(item) ?? 0) + 1
    if (count >= k) return true
    temp.set(item, count)
  }

  return false
}

console.log(containsAtLeastK2([10, 20, 30], 1))