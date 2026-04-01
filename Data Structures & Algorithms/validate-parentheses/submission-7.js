class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {
        let validParams={'}':'{',']':'[',')':'('}
        let stack=[]
        for(let i=0;i<s.length;i++){
            if(validParams[s[i]]){
                if(stack.pop()!=validParams[s[i]])
                    return false
            }
            else
                stack.push(s[i])
        }
        return stack.length == 0 ? true : false
    }
}
