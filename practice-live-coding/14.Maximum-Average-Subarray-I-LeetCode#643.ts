function findMaxAverage(nums: number[], k: number): number {
    let sum = 0

    for (let i = 0; i < k; i++) {
        sum += nums[i]
    }

    let maxSum = sum

    for (let right = k; right < nums.length; right++) {
        sum += nums[right] - nums[right - k]
        maxSum = Math.max(maxSum, sum)
    }

    return maxSum / k
}

console.log(findMaxAverage([1, 12, -5, -6, 50, 3], 4)) // 12.75
console.log(findMaxAverage([5], 1))                    // 5
console.log(findMaxAverage([1, 2, 3, 4, 5], 2))        // 4.5
console.log(findMaxAverage([-1, -2, -3, -4], 2))       // -1.5
console.log(findMaxAverage([0, 0, 0, 0], 3))           // 0
console.log(findMaxAverage([4, 2, 1, 3, 3], 2))        // 3
console.log(findMaxAverage([7, 4, 5, 8, 8], 3))        // 7
console.log(findMaxAverage([-5, 10, -3, 4], 1))        // 10
console.log(findMaxAverage([1, 2, 3], 3))              // 2