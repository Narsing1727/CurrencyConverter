
const BASE_URL = "https://2024-03-06.currency-api.pages.dev/v1/currencies/inr.json";
const fromCurr = document.querySelector('.from select');
const toCurr = document.querySelector('.to select');

 const msg = document.querySelector('.msg');
 const button = document.querySelector('form button');
const dropdown = document.querySelectorAll(".dropdown select");
for(select of dropdown){
    for(code in countryList){
        let newOption = document.createElement("option");
        newOption.innerText = code;
        newOption.value = code;
        if(select.name === "from" && code === "USD"){
            newOption.selected = "selected";
        }
         else  if(select.name === "to" && code === "INR"){
            newOption.selected = "selected";
        }
        select.append(newOption);
    }
    select.addEventListener("change" , (evt) => {
        updateFlag(evt.target);
    })
}

const updateFlag = (el) => {
let currCode = el.value;
console.log(currCode);
let countryCode = countryList[currCode];
let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
let img = el.parentElement.querySelector("img");
img.src = newSrc;
}


button.addEventListener("click", async (evt) => {
    evt.preventDefault();
    let amount = document.querySelector('.amount input');
    let amnValue = amount.value;
    // console.log(amnValue);
    if(amnValue === "" || amnValue < 1 ){
        amnValue = 1;
         amount.value = "1";
    }
console.log(fromCurr.value , toCurr.value);
let URL = `https://2024-03-06.currency-api.pages.dev/v1/currencies/${fromCurr.value.toLowerCase()}.json`;

let response = await fetch(URL);
let data = await response.json();
let result = data[fromCurr.value.toLowerCase()]?.[toCurr.value.toLowerCase()];

msg.innerText = `${amnValue} ${(fromCurr.value)} = ${result*amnValue} ${toCurr.value} ` ;
});

