// Miten saan turvallisesti laskettua 10:een?
const maxNumber = 10;
const maxMeganumber = 50;
let growingNumber = 0;

function NumberGrower(inputNumber) {

    while (growingNumber < inputNumber) {
        growingNumber++;
        console.log(growingNumber);
  } 
}

function numberReturner() {
    const answer = 1 + 5;
    return answer;
}
// Run function on intervals
setInterval(() => {
    NumberGrower(numberReturner);
}, 1000);

