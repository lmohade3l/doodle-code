function moveZeroes(nums: number[]): void {
        let slow = 0;

        for (let fast = 1; fast < nums.length; fast++) {
                if (nums[slow] !== 0) {
                        slow++;
                } else if (nums[slow] === 0 && nums[fast] === 0) {
                        continue
                } else {
                        let temp = nums[fast]
                        nums[fast] = nums[slow]
                        nums[slow] = temp

                        slow++;
                }
        }
}

// [0, 1, 0, 3, 12] → [1, 3, 12, 0, 0]

// simpler
function moveZeroes2(nums: number[]): void {
        let slow = 0;

        for (let fast = 0; fast < nums.length; fast++) {
                if (nums[fast] !== 0) {
                        [nums[slow], nums[fast]] = [nums[fast], nums[slow]];
                        slow++;
                }
        }
}

moveZeroes([0])