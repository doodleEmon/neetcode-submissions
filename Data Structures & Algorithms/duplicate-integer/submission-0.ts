class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums: number[]): boolean {
        let hashMap = new Map<number, number>();

        for(const num of nums) {
            if(hashMap.has(num)) {
                return true;
            } else {
                hashMap.set(num, 1);
            }
        }

        return false;
    }
}
