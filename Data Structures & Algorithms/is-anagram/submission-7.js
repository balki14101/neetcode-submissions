class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if(s.length != t.length) return false
        let sHash = {}
        for(let i=0;i<s.length;i++){
            if(sHash[s[i]] == undefined)
                sHash[s[i]] = 1
            else
                sHash[s[i]]++
        }

        for(let i=0;i<t.length;i++){
            if(sHash[t[i]]!=undefined && sHash[t[i]]!=0)
                sHash[t[i]]--
            else
                return false
        }
        return true
    }
}
