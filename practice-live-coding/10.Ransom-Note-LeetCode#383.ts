function canConstruct(ransomNote: string, magazine: string): boolean {
        if (magazine.length < ransomNote.length) return false

        const seen = new Map<string, number>()

        for (let i = 0; i < magazine.length; i++) {
                seen.set(magazine[i], (seen.get(magazine[i]) ?? 0) + 1)
                if (ransomNote[i]) {
                        seen.set(ransomNote[i], (seen.get(ransomNote[i]) ?? 0) - 1)
                }
        }

        for (const item of seen.values()) {
                if (item < 0) return false
        }

        return true
}