class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        let hash={}
        for(let i=0;i<nums.length;i++){
            if(hash[nums[i]] == undefined)
                hash[nums[i]] = 1
            else
                hash[nums[i]]++
        }
        let tempArray = []
        for(let[key,value] of Object.entries(hash)){
            if(tempArray[value] == undefined)
                tempArray[value] = [Number(key)]
            else
                tempArray[value].push(Number(key))
        }
        let result = []
        for(let i=tempArray.length-1;i>=0;i--){
            if(tempArray[i]!=undefined && result.length<k){
                result.push(...tempArray[i])
            }
            else if(result.length==k)
                return result
        }
    }
}
