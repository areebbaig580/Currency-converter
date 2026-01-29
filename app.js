const dropdowns = document.querySelectorAll(".dropdown");
const btn = document.querySelector(".btn");
const fromCurr = document.querySelector("#from");
const toCurr = document.querySelector("#to");
const msg = document.querySelector(".msg")



for (let dropdown of dropdowns) {

    for (currCode in countryList) {
        let newOption = document.createElement("option");
        newOption.innerText = currCode;
        newOption.value = currCode;

        if (dropdown.name === "from" && currCode === "USD") {
            newOption.selected = "selected";
        } else if (dropdown.name === "to" && currCode === "INR") {
            newOption.selected = "selected";
        }
        dropdown.append(newOption);
    }
    dropdown.addEventListener("change", (evt) => {
        changeCountryFlag(evt.target);
        changeCurrencySymb(evt.target);
    });
}



const currConverter = async () => {
    let amount = document.querySelector("#amt");
    amtValue = amount.value;
    const URL = `https://api.frankfurter.app/latest?amount=${amtValue}&from=${fromCurr.value}&to=${toCurr.value}`;
    let response = await fetch(URL);
    let data = await response.json();
    let rate = data.rates[toCurr.value];


    msg.innerHTML = rate;

}
const changeCurrencySymb = (elem) => {
    let currName = elem.value;
    let currChange = currencySymbols[currName];
    let currSymbol = elem.closest(".box").querySelector(".curr-symb");
    currSymbol.innerHTML = currChange;


}

const changeCountryFlag = (element) => {
    let currCode = element.value;
    let countryCode = countryList[currCode];
    let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
    let flagImg = element.parentElement.querySelector(".flagImg");

    flagImg.src = newSrc;

};

btn.addEventListener("click", (evt) => {
    currConverter();

})