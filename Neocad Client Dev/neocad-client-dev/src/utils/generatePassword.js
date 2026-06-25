//generate a random password that fits the requirements
export const generatePassword = () => {
    const chars = [
        "0123456789", "ABCDEFGHIJKLMNOPQRSTUVWXYZ", "@$!%*?&", "abcdefghijklmnopqrstuvwxyz"
    ]
    let res = []
    for (let i=0; i<5; i++) {
        chars.forEach(element => {
            res.push(element[Math.floor(Math.random()*element.length)])
        })
    }
    function randInt(this_max) { // return int between 0 and this_max - 1
        let umax = Math.pow(2, 32);
        let max = umax - (umax % this_max);
        let r = new Uint32Array(1);
        do {
            crypto.getRandomValues(r);
        } while(r[0] > max);
        return r[0] % this_max;
    }
    function shuffle(arr) { // https://en.wikipedia.org/wiki/Fisher%E2%80%93Yates_shuffle#The_modern_algorithm
        for (let i = 0, n = arr.length; i < n - 2; i++) {
            let j = randInt(n - i);
            [arr[j], arr[i]] = [arr[i], arr[j]];
        }
        return arr;
    }
    shuffle(res)
    return res.join('')
}
