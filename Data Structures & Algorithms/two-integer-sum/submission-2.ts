class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {
        const hashMap = new Map<number, number>();

        for(let i = 0; i < nums.length; i++) {
            const temp = target - nums[i];

            if(hashMap.has(temp)) {
                return [i, hashMap.get(temp)];
            } else {
                hashMap.set(nums[i], i);
            }
        }

        return [];
    }
}
