function frequencySort(s: string): string {
        const seen = new Map<string , number>()
        for (let i = 0; i < s.length; i++) {
                seen.set(s[i], (seen.get(s[i]) ?? 0) + 1)
        }

        const sorted = [...seen.entries()].sort(([, v1], [, v2]) => v2 - v1)

        let res = ''
        for (const [alphabet, freq] of sorted) {
                res += alphabet.repeat(freq)
        }

        return res
}

console.log(frequencySort("leetcode"))