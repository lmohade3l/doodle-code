function groupAnagrams(strs: string[]): string[][] {
        const seen = new Map<string, string[]>()

        for (const item of strs) {
                const sorted = item.split('').sort().join('')
                if(seen.has(sorted)){
                       seen.get(sorted)?.push(item)
                } else {
                        seen.set(sorted , [item])
                }
        }

       return [...seen.values()]

}

groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"])
