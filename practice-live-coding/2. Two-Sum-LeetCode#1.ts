// function twoSum(
//         nums: number[],
//         target: number
// ): number[] {
//         const temp = new Map<number, number>()

//         for (let i = 0; i < nums.length; i++) {
//                 const remain = target - nums[i]

//                 if (temp.has(remain)) {
//                         return [temp.get(remain), i]
//                 }

//                 else {
//                         temp.set(nums[i], i)
//                 }
//         }
// }

// fix types and naming
function twoSum2(
        nums: number[],
        target: number
): number[] {
        const seen = new Map<number, number>()

        for (let i = 0; i < nums.length; i++) {
                const complement = target - nums[i]

                const seenIndex = seen.get(complement)
                if (seenIndex !== undefined) {
                        return [seenIndex, i]
                }

                else {
                        seen.set(nums[i], i)
                }
        }

        throw new Error('no matching indexes found')
}


console.log(twoSum2([2, 7, 11, 15], 9))