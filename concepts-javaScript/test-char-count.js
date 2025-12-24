function charCount(str) {
    let chMap = {};

    for (let ch of str) {
        if (ch !== " ") {
            chMap[ch] = (chMap[ch] || 0) + 1;
        }
    }

    console.log(chMap);
}


charCount("Hi this is Mrinal");