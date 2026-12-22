function isAnagram(
        s: string,
        t: string
): boolean {
        const seenS = new Map<string, number>()
        const seenT = new Map<string, number>()

        for (let i = 0; i < s.length; i++) {
                if (!t.includes(s[i]) || !s.includes(t[i])) return false
                seenS.set(s[i], (seenS.get(s[i]) ?? 0) + 1)
                seenT.set(t[i], (seenT.get(t[i]) ?? 0) + 1)
        }

        for (const item of seenS.keys()) {
                if (seenT.get(item) !== seenS.get(item)) return false
        }

        return true
}

// check for length!
function isAnagram2(
        s: string,
        t: string
): boolean {
        if (s.length !== t.length) return false;

        const seenS = new Map<string, number>()
        const seenT = new Map<string, number>()

        for (let i = 0; i < s.length; i++) {
                // we don't need this, it just adds time complexity
                // if (!t.includes(s[i]) || !s.includes(t[i])) return false
                seenS.set(s[i], (seenS.get(s[i]) ?? 0) + 1)
                seenT.set(t[i], (seenT.get(t[i]) ?? 0) + 1)
        }

        for (const item of seenS.keys()) {
                if (seenT.get(item) !== seenS.get(item)) return false
        }

        return true
}

// use one map!
function isAnagram3(
        s: string,
        t: string
): boolean {
        if (s.length !== t.length) return false;

        const seen = new Map<string, number>()

        for (let i = 0; i < s.length; i++) {
                seen.set(s[i], (seen.get(s[i]) ?? 0) + 1)
                seen.set(t[i], (seen.get(t[i])??0) - 1 )
        }

        for(const item of seen.values()){
                if(item !== 0) return false
        }

        return true
}

console.log(isAnagram3("anargam", "amargan"))