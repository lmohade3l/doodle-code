function maxVowels(s: string, k: number): number {
        let count = 0
        const vowels = ['a', 'i', 'e', 'u', 'o']

        for (let i = 0; i < k; i++) {
                if (vowels.includes(s[i])) count++
        }

        let maxCount = count
        if (maxCount === k) return k

        for (let right = k; right < s.length; right++) {
                count += (vowels.includes(s[right]) ? 1 : 0) - (vowels.includes(s[right - k]) ? 1 : 0)
                maxCount = Math.max(maxCount, count)
                if (maxCount === k) return k
        }

        return maxCount
}

console.log(maxVowels("abciiidef", 3))    // 3
console.log(maxVowels("aeiou", 2))        // 2
console.log(maxVowels("leetcode", 3))     // 2
console.log(maxVowels("rhythms", 4))      // 0
console.log(maxVowels("a", 1))            // 1
console.log(maxVowels("hello", 5))        // 2
console.log(maxVowels("bbbbbaei", 3))     // 3
console.log(maxVowels("aaaaaa", 4))       // 4
console.log(maxVowels("tryhard", 4))      // 1
console.log(maxVowels("education", 5))    // 3