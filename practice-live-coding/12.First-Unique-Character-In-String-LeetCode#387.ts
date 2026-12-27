function firstUniqChar(s: string): number {
        const seen = new Map<string, number>()

        for (let i = 0; i < s.length; i++) {
                seen.set(s[i], (seen.get(s[i]) ?? 0) + 1)
        }

        for (const [key, value] of seen.entries()) {
                if (value === 1) return s.indexOf(key)
        }

        return -1
}

console.log(firstUniqChar("leetcode"))      // 0
console.log(firstUniqChar("loveleetcode"))  // 2
console.log(firstUniqChar("aabb"))          // -1
console.log(firstUniqChar("a"))             // 0
console.log(firstUniqChar("aabbc"))         // 4
console.log(firstUniqChar("abacabad"))     // 3
console.log(firstUniqChar("aabbccdde"))    // 8
console.log(firstUniqChar("zxyzzxy"))      // -1