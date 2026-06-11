function convert() {
    let amount = document.getElementById("amount").value;
  
    let from = document.getElementById("from").value;
  
    let to = document.getElementById("to").value;
    
    if (amount === ""  || amount <= 0)
    {
        alert("Please enter a valid amount.");
    }

    let url =`https://v6.exchangerate-api.com/v6/b1a98dcaedb4f808ea93ed11/latest/${from}`;

    fetch(url)
    .then(response => response.json())
    .then(data => {
    
        let rate = data.conversion_rates[to]; //getting thye rate
        let result = amount*rate; 

        const resultbox = document.getElementById("result");
        
        resultbox.textContent = `${amount} ${from} = ${result.toFixed(2)} ${to}`;
    })
    .catch(() =>{
        alert("Error")
    })
    

}