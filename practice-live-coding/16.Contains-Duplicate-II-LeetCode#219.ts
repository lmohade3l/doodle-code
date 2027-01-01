function containsNearbyDuplicate(nums: number[], k: number): boolean {
        const seen = new Set<number>()
        for (let i = 0; i < k + 1; i++) {
                if (i === nums.length) break;
                if (seen.has(nums[i])) return true
                seen.add(nums[i])
        }
        let left = 0

        while (left < nums.length) {
                if(left + k + 1 >= nums.length) break;
                seen.delete(nums[left])
                if (seen.has(nums[left + k + 1])) {
                        return true
                }
                seen.add(nums[left + k + 1])
                left++;
        }

        return false
}

// console.log(containsNearbyDuplicate([1, 2, 3, 1], 3))        // true
// console.log(containsNearbyDuplicate([1, 0, 1, 1], 1))        // true
// console.log(containsNearbyDuplicate([1, 2, 3, 1, 2, 3], 2))  // false
// console.log(containsNearbyDuplicate([1, 1], 0))              // false
// console.log(containsNearbyDuplicate([1], 1))                 // false
// console.log(containsNearbyDuplicate([1, 2, 3, 4], 5))        // false
// console.log(containsNearbyDuplicate([-1, 2, -1], 2))         // true
// console.log(containsNearbyDuplicate([1, 2, 3, 1, 1], 1))     // true
// console.log(containsNearbyDuplicate([99, 99], 2))            // true
// console.log(containsNearbyDuplicate([1, 2, 1, 2], 1))        // false
console.log(containsNearbyDuplicate([1,2,3,4,5,6,7,8,9,10], 15))        // false