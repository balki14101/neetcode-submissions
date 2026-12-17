class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        let hash={}
        for(let i=0;i<nums.length;i++){
            if(hash[nums[i]] == undefined)
                hash[nums[i]] = 1
            else
                hash[nums[i]]++
        }
        for(let [key,value] of Object.entries(hash)){
            if(value != 1)
                return true
        }
        return false
    }
}
