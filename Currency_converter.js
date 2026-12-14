//Base API URL
const BASE_URL = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";

//Selecting HTML elements using DOM
const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");
const refreshBtn = document.querySelector("#refresh-btn");

//Creating currency dropdown options
for(let select of dropdowns){
    for ( let currCode in countryList){
        let newOption = document.createElement("option");//This creates a new HTML option element
        newOption.innerText=currCode;//This sets the visible text of the option.
        newOption.value = currCode;//This sets the value of the option.
       

        //Setting default currencies
        if(select.name == "from" && currCode === "USD"){
            newOption.selected = "selected";
        }else if (select.name === "to" && currCode === "INR"){
            newOption.selected = "selected";
        }
         
        //This adds the newly created option to the current dropdown.
        select.append(newOption);
    }
    //Adding a change event listener
    select.addEventListener("change",(evt) =>{
        updateFlag(evt.target);
    });
}

//Understanding the updateExchangeRate() function
const updateExchangeRate = async ()=> {
    let amount = document.querySelector(".amount input");//Get the amount entered by the user
    let amtVal = amount.value;//This retrieves the value entered by the user.
    console.log(amtVal);//This prints the entered amount in the browser Console.
    

    //Validate the amount
    if(amtVal ==="" || amtVal < 1){
        amtVal =1;
        amount.value = "1";
    }
    
    //Create the API URL
    const URL = `${BASE_URL}/${fromCurr.value.toLowerCase()}.json`;
    let response = await fetch(URL);//Fetch data from the API
    let data = await response.json();//Convert the response into JSON
    let rate = data[fromCurr.value.toLowerCase()][toCurr.value.toLowerCase()];//Get the exchange rate
    
    let finalAmount = amtVal * rate;//Calculate the final amount
    msg.innerText = `${amtVal} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;//Display the result----like----10 USD = 885 INR

}

//Understanding the updateFlag() function
const updateFlag = (element) => {
   let currCode = element.value;//This gets the selected currency code
   let countryCode = countryList[currCode];//countryList object maps currency codes to country codes.
   let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
   let img = element.parentElement.querySelector("img");//It finds the image inside .select-container
   img.src = newSrc;

};

//Button click event
btn.addEventListener("click", (evt) =>{
    evt.preventDefault();//prevents that default form submission behavior.
    updateExchangeRate();//This calls the conversion function.

});


//Window load event
window.addEventListener("load",() => {//When webpage finishes loading, this code automatically calls:
    updateFlag(fromCurr);
    updateFlag(toCurr);
    updateExchangeRate();
});

refreshBtn.addEventListener("click", () => {

    // Reset amount
    document.querySelector(".amount input").value = "100";

    // Reset currencies
    fromCurr.value = "USD";
    toCurr.value = "INR";

    // Update flags
    updateFlag(fromCurr);
    updateFlag(toCurr);

    // Update exchange rate
    updateExchangeRate();

});