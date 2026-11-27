const baseUrl =
  "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";
const dropdown1 = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const message = document.querySelector(".msg");
for (let select of dropdown1) {
  for (code in countryList) {
    let newOption = document.createElement("option");
    newOption.innerText = code;
    newOption.value = code;
    if (select.name === "from" && code === "USD") {
      newOption.setAttribute("selected", "");
    }
    if (select.name === "to" && code === "BDT") {
      newOption.setAttribute("selected", "");
    }
    select.append(newOption);
  }
  select.addEventListener("change", (evt) => {
    updateFlag(evt.target);
  });
}

const updateFlag = (selectFlag) => {
  let curCode = selectFlag.value;
  let countryCode = countryList[curCode];
  let flagImg = selectFlag.parentElement.querySelector("img");
  flagImg.src = `https://flagsapi.com/${countryCode}/shiny/64.png`;
};

btn.addEventListener("click", (e) => {
  e.preventDefault();
  let amount = document.querySelector(".amount input");
  let amountVal = amount.value;
  if (amountVal === "" || amountVal < 1) {
    amount.value = "1";
    amountVal = 1;
  }
  const URL = `${baseUrl}/${fromCurr.value.toLowerCase()}.json`;
  exchangeRate(fromCurr.value, toCurr.value, amountVal, URL);
});

const exchangeRate = async (fromCurrency, toCurrency, amount, URL) => {
  try {
    const response = await fetch(URL);
    if (!response.ok) {
      throw new Error("Unable to retrieve exchange rates.");
    }

    const data = await response.json();
    const rate = data[fromCurrency.toLowerCase()]?.[toCurrency.toLowerCase()];
    if (typeof rate !== "number") {
      throw new Error(`Rate for ${toCurrency} is unavailable.`);
    }

    const convertedAmount = Number(amount) * rate;
    message.textContent = `${amount} ${fromCurrency} = ${convertedAmount.toFixed(2)} ${toCurrency}`;
  } catch (error) {
    console.error(error);
    message.textContent = `Unable to get the ${fromCurrency} to ${toCurrency} exchange rate.`;
  }
};
