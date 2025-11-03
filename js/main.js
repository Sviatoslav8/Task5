//Task 1

const arrNum = [23,456,3,4,22,52,6,4,425,3];

console.log(Math.min(...arrNum));
console.log(Math.max(...arrNum));

//Task 2

const findDistance = function(x1,y1,x2,y2){
    const result = Math.sqrt(Math.pow((x2 - x1),2) + Math.pow((y2 - y1),2));
    return result;
}

console.log(findDistance(2,3,7,8));

//Task 3

let userDate = new Date();
userDate = prompt("Enter date","2008-07-16")

const dateReverse = function(date){
    let newDate = date.split("-");

    return newDate.reverse().join("-");
}

console.log(dateReverse(userDate));

//Task 4

const cutStr = function(str, num){
    let newStr = "";
    for(let i = 0; i < num-3;i++){
        newStr += str[i];
    }
    console.log(newStr.padEnd(num,"."));
}

cutStr("Hello my name is Sviatoslav and i'm 17 years old", 10);

//Task 5

let userStr = prompt("Enter string","Hello World");

const delleteSpace = function(str){
    let arrStr = str.trim().split(" ").filter(i => i).join(" ");
    console.log(arrStr.toString());
}
delleteSpace(userStr);

//Task 7

let upperStr = prompt("Enter string", "hello world");

const strToUpper = function(str){
    let newStr = str[0].toUpperCase();
    for(let i = 1; i < str.length;i++){
        if(str[i] == " "){
            newStr += str[i];
            newStr += str[i+1].toUpperCase();
            i++;
        }
        else{
            newStr += str[i];
        }
    }
    return newStr;
}

console.log(strToUpper(upperStr));

//Task 6

const cssToCamelCase = function(cssStr){
    let cssArr = cssStr.split("-");
    for(let i = 1; i<cssArr.length;i++){
        let result = cssArr[i];
        cssArr[i]=result[0].toUpperCase() + result.slice(1);
    }
    return cssArr.join("") ;
}

console.log(cssToCamelCase("font-size-weigth"));

//Task 8

const newYear = function(){
    let now = new Date();
    let year = now.getFullYear() + 1;
    let newYear = new Date(`January 1, ${year} 00:00:00`);
    const diff = newYear - now;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    document.getElementById('days').textContent = days;
    document.getElementById('hours').textContent = hours;
    document.getElementById('minutes').textContent = minutes;
    document.getElementById('seconds').textContent = seconds;
}

newYear();
setInterval(newYear, 1000);
