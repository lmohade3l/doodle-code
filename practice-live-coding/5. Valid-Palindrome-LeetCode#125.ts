function isPalindrome(s: string): boolean {
        const trimmed = s.toLowerCase().replace(/[^a-z0-9]/g, '');
        let start = 0
        let end = trimmed.length - 1;

        while (start < end) {
                if (trimmed[start] !== trimmed[end]) return false
                start++;
                end--;
        }

        return true
}

// do not create a new string
const isAlphaNumeric = (char: string): boolean => {
        return /[a-z0-9]/i.test(char);
};
function isPalindrome2(s: string): boolean {
        let start = 0
        let end = s.length - 1;

        while (start < end) {
                if (!isAlphaNumeric(s[start])) {
                        start++;
                } else if (!isAlphaNumeric(s[end])) {
                        end--;
                } else if (s[start].toLowerCase() !== s[end].toLowerCase()) {
                        return false
                } else {
                        start++;
                        end--;
                }
        }

        return true
}

console.log(isPalindrome2("A man, a plan, a canal: Panama"))