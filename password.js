
document.querySelector(".darkMode").addEventListener("click", function(){
    document.querySelector(".body").style.backgroundColor = '#3c162f';
    document.querySelector(".generatorBox").style.backgroundColor = '#7a0045';
    document.querySelector(".generatorBox").style.boxShadow = '2px 2px 4px 5px rgba(255, 255, 255, 0.5)';
    document.querySelector(".boxHeader").style.color = 'white';
    document.querySelector(".generateButton").style.color = 'white';
    document.querySelector(".generateButton").style.backgroundColor = '#1d2e28';
    document.querySelector(".resetButton").style.color = 'white';
    document.querySelector(".resetButton").style.backgroundColor = '#52007a';
    document.querySelector(".darkMode").style.color = 'white';
    document.querySelector(".lightMode").style.color = 'white';
    document.querySelector(".passwordOutput").style.backgroundColor = 'black';
    document.querySelector(".passwordOutput").style.color = 'white';
    document.querySelector(".copyButton").style.color = 'white';
    document.querySelector(".characterLength").style.color = 'white';
})

document.querySelector(".lightMode").addEventListener("click", function(){
    document.querySelector(".body").style.backgroundColor = 'white';
    document.querySelector(".generatorBox").style.backgroundColor = '#eed2cc';
    document.querySelector(".generatorBox").style.boxShadow = '2px 2px 4px 5px rgba(0, 0, 0, 0.5)';
    document.querySelector(".boxHeader").style.color = 'black';
    document.querySelector(".generateButton").style.color = 'black';
    document.querySelector(".generateButton").style.backgroundColor = '#2bc016';
    document.querySelector(".resetButton").style.color = 'black';
    document.querySelector(".resetButton").style.backgroundColor = '#e05263';
    document.querySelector(".darkMode").style.color = 'black';
    document.querySelector(".lightMode").style.color = 'black';
    document.querySelector(".passwordOutput").style.backgroundColor = 'rgb(239, 237, 237)';
    document.querySelector(".passwordOutput").style.color = 'black';
    document.querySelector(".copyButton").style.color = 'black';
    document.querySelector(".characterLength").style.color = 'black';
})



const textarray = ['`','~','!','@','#','$','%','^','&','*','(',')','_','-','+','=','{','[','}',']','|',':',"'",'"',',','<','>','.','?','/','1','2','3','4','5','6','7','8','9','0','Q','W','E','R','T','Y','U','I','O','P','A','S','D','F','G','H','J','K','L','Z','X','C','V','B','N','M','q','w','e','r','t','y','u','i','o','p','a','s','d','f','g','h','j','k','l','z','x','c','v','b','n','m'];

console.log(textarray.length);


document.querySelector(".generateButton").addEventListener("click", function(){ 

const char1 = Math.trunc((Math.random()*80)+1);
const char2 = Math.trunc((Math.random()*81)+1);
const char3 = Math.trunc((Math.random()*82)+1);
const char4 = Math.trunc((Math.random()*83)+1);
const char5 = Math.trunc((Math.random()*84)+1);
const char6 = Math.trunc((Math.random()*85)+1);
const char7 = Math.trunc((Math.random()*86)+1);
const char8 = Math.trunc((Math.random()*87)+1);
const char9 = Math.trunc((Math.random()*88)+1);
const char10 = Math.trunc((Math.random()*89)+1);
const char11 = Math.trunc((Math.random()*90)+1);
const char12 = Math.trunc((Math.random()*91)+1);
const char13 = Math.trunc((Math.random()*92)+1);
const char14 = Math.trunc((Math.random()*79)+1);
const char15 = Math.trunc((Math.random()*50)+1);
const char16 = Math.trunc((Math.random()*14)+1);

    document.querySelector(".passwordOutput").value = `${textarray[char1]}${textarray[char2]}${textarray[char3]}${textarray[char4]}${textarray[char5]}${textarray[char6]}${textarray[char7]}${textarray[char8]}${textarray[char9]}${textarray[char10]}${textarray[char11]}${textarray[char12]}${textarray[char13]}${textarray[char14]}${textarray[char15]}${textarray[char16]}`;

    document.querySelector(".characterLength").textContent = `Password Length ${document.querySelector(".passwordOutput").value.length}`;

});

document.querySelector(".resetButton").addEventListener("click", function(){
    document.querySelector(".passwordOutput").value = '';
    document.querySelector(".characterLength").textContent = '';
})


