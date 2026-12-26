function frequencySort2(s: string): string {
        const seen = new Map<string, number>()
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

function frequencySort(s: string): string {
        const seen = new Map<string, number>()
        const freqMap = new Map<number, string[]>()

        for (let i = 0; i < s.length; i++) {
                seen.set(s[i], (seen.get(s[i]) ?? 0) + 1)
        }

        for (const [char, freq] of seen.entries()) {
                const saved = freqMap.get(freq)
                if(!saved) freqMap.set(freq, [char])
                else freqMap.set(freq, [...saved , char])
        }

        let res = ''
        for (let i = s.length; i > 0; i--) {
                if(!freqMap.has(i)) continue;
                res+= freqMap.get(i)?.map(l => l.repeat(i)).join('')
        }

        return res
}

console.log(frequencySort("leetcode"))