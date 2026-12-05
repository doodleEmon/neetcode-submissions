class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        if (s.length !== t.length) return false;

        let hashMapForFirstNumber = new Map<string, number>();
        let hashMapForSecondNumber = new Map<string, number>();

        for (let i = 0; i < s.length; i++) {
            hashMapForFirstNumber.set(s[i], (hashMapForFirstNumber.get(s[i]) ?? 0) + 1);
            hashMapForSecondNumber.set(t[i], (hashMapForSecondNumber.get(t[i]) ?? 0) + 1);
        }

        if (hashMapForFirstNumber.size !== hashMapForSecondNumber.size) return false;

        for (const [k, v] of hashMapForFirstNumber) {
            if (hashMapForSecondNumber.get(k) !== v) return false;
        }

        return true;
    }
}
