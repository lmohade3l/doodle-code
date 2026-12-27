function longestAffordableRun(prices: number[], budget: number): number {
    let maxLength = 0
    let index = -1

    while (index < prices.length) {
        index++
        let forwardIndex = index + 1
        let remainingBudget = budget - prices[index]

        while (budget > 0 && forwardIndex < prices.length) {
            forwardIndex++
            remainingBudget -= prices[forwardIndex]
        }

        maxLength = Math.max(maxLength, forwardIndex - index)
    }

    return maxLength
}

longestAffordableRun([3,1,2,7,4,2,1,1,5] , 8)