class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
        let hashMap = new Map<string, string[]>();

        for(const s of strs) {
            const key = s.split('').sort().join('');

            if(!hashMap.has(key)) hashMap.set(key, []);

            hashMap.get(key).push(s);
        }

        return [...hashMap.values()];
    }
}
