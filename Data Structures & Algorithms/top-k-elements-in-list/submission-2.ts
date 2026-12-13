class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums: number[], k: number): number[] {
        const hashMap = new Map();

        for (let num of nums) {
            hashMap.set(num, (hashMap.get(num) ?? 0) + 1);
        }

        const sortedArr = [...hashMap.entries()].sort((a, b) => b[1] - a[1]);

        return sortedArr.slice(0, k).map((item) => item[0]);
    }
}
