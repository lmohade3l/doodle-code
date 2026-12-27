const transactions = [
        { id: 1, amount: 100 },
        { id: 2, amount: 200 },
        { id: 1, amount: 100 },
        { id: 3, amount: 300 },
        { id: 2, amount: 200 }
];

const clean = new Set()
const newTransactions = transactions.filter(item => {
        if (!clean.has(item.id)) {
                clean.add(item.id)
                return true
        }
        return false
})

console.log(newTransactions)

// keep latest update and ids order
const transactions2 = [
        { id: 1, amount: 100, status: "pending" },
        { id: 2, amount: 200, status: "pending" },
        { id: 1, amount: 100, status: "success" },
        { id: 3, amount: 300, status: "failed" },
        { id: 2, amount: 200, status: "success" }
];

const latest = new Map()

transactions2.forEach(item => {
        latest.set(item.id, item)
})
console.log([...latest.values()])