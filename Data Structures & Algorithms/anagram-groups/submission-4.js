class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        let hash={}
        for(let i=0;i<strs.length;i++){
            let key = new Array(26).fill(0)
            let word = strs[i]
            for(let j=0;j<word.length;j++){
                let index = word[j].charCodeAt(0) - 'a'.charCodeAt(0)
                key[index]++
            }
            if(hash[key] == undefined)
                hash[key] = [word]
            else
                hash[key].push(word)
        }
        let result = []
        for(let [key,value] of Object.entries(hash)){
            result.push(value)
        }
        return result
    }
}
