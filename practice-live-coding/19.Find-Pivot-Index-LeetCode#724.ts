function pivotIndex(nums: number[]): number {
        let totalSum = 0
        for (let i = 0; i < nums.length; i++) {
                totalSum += nums[i]
        }

        let localSum = 0
        for (let i =0; i<nums.length; i++) {
                if(totalSum - nums[i] === localSum) return i
                localSum+= nums[i]
                totalSum -= nums[i]
        }

        return -1
}

console.log(pivotIndex([1, 7, 3, 6, 5, 6]))  // 3
console.log(pivotIndex([1, 2, 3]))           // -1
console.log(pivotIndex([2, 1, -1]))          // 0
console.log(pivotIndex([0, 0, 0]))           // 0
console.log(pivotIndex([5]))                 // 0
console.log(pivotIndex([1, 2, 1]))           // 1
console.log(pivotIndex([-1, -1, 0, 1, 1]))  // -1
console.log(pivotIndex([1, -1, 2]))          // 2
console.log(pivotIndex([1, 2, 3, 2, 1]))     // 2
console.log(pivotIndex([1, -1, 0, 0]))       // 2