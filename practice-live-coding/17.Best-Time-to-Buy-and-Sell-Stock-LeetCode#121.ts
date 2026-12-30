function maxProfit(prices: number[]): number {
        let minPrice = Infinity
        let bestProfit = 0
        for (let i = 0; i < prices.length; i++) {
                minPrice = Math.min(minPrice, prices[i])
                bestProfit = Math.max(bestProfit , prices[i] - minPrice)
        }

        return bestProfit
}

console.log(maxProfit([7, 1, 5, 3, 6, 4]))  // 5
console.log(maxProfit([7, 6, 4, 3, 1]))     // 0
console.log(maxProfit([1, 2, 3, 4, 5]))     // 4
console.log(maxProfit([5]))                 // 0
console.log(maxProfit([2, 2, 2, 2]))        // 0
console.log(maxProfit([2, 4, 1]))           // 2
console.log(maxProfit([3, 2, 6, 5, 0, 3]))  // 4
console.log(maxProfit([1, 7, 2, 10]))       // 9
console.log(maxProfit([9, 1, 8, 0, 5]))     // 7
console.log(maxProfit([2, 1, 2, 1, 0, 1]))  // 1