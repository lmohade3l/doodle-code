function twoSum(numbers: number[], target: number): number[] {
        let first = 0;
        let last = numbers.length - 1

        while (first < last) {
                if (numbers[first] + numbers[last] === target) return [first+1, last+1]
                else if (numbers[first] + numbers[last] > target) {
                        last--
                } else if(numbers[first] + numbers[last] < target) {
                        first++
                }
        }

        throw new Error('no matching tuple found')
}
console.log(twoSum([2, 7, 11, 15], 9))      // [1, 2]
console.log(twoSum([2, 3, 4], 6))           // [1, 3]
console.log(twoSum([-1, 0], -1))            // [1, 2]
console.log(twoSum([1, 2, 4, 6, 10], 8))    // [2, 4]
console.log(twoSum([1, 3, 5, 7, 9], 12))    // [2, 5] or [3, 4]
console.log(twoSum([3, 3], 6))              // [1, 2]
console.log(twoSum([-5, -2, 1, 4, 8], 6))   // [2, 5]
console.log(twoSum([1, 2, 3, 4, 5], 9))     // [4, 5]