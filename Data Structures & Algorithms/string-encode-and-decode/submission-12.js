class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs) {
        let encodedString = ''
        for(let i=0;i<strs.length;i++)
            encodedString+=strs[i].length+"#"+strs[i]
        console.log(encodedString)
        return encodedString
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    //15#jdkhgjsgdfgndjlkfg5#hello
    decode(str) {
        let result = []
        let wordCount = 0
        for(let i=0;i<str.length;i++){
            if(!isNaN(str[i]) && str[i+1] == "#"){
                wordCount = (wordCount*10) + Number(str[i])
                let word = str.slice(i+2,i+2+wordCount)
                result.push(word)
                i += wordCount+1
                wordCount = 0 
            }
            else if(!isNaN(str[i]) && str[i+1] != "#"){
                wordCount = (wordCount*10) + Number(str[i])
            }
                
        }
        return result
    }
}
