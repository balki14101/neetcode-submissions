class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    encode(strs) {
        let encodedString=''
        for(let i=0;i<strs.length;i++)
            encodedString+= strs[i].length+'#'+strs[i]
        return encodedString
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
        let length = 0
        let result = []
        for(let i=0;i<str.length;i++){
            if(!isNaN(str[i]) && str[i+1]=="#"){
                length=(length*10)+Number(str[i])
                let word = str.slice(i+2,i+2+length)
                result.push(word)
                i = i+2+length-1
                length=0
            }
            else if(!isNaN(str[i]) && str[i+1]!="#"){
                length = (length*10)+Number(str[i])
            }
        }
        return result
    }
}
