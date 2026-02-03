// select bar elements
let gasBar = document.getElementById("gas-sensor-fill");
let tempBar = document.getElementById("temp-sensor-fill");

// select text elements
let ActualValuesGas = document.getElementById("ActualValuesGas");
let ActualValuesTemp = document.getElementById("ActualValuesTemp");

let gasValueMin = 0 ;
let gasValueMax = 1000 ;

let tempValueMin = 0 ;
let tempValueMax = 50 ;

setInterval(() => 
{
    fetch("http://10.213.97.62/data")
        .then(response => response.json())
        .then
        (
            data => 
            {
                console.log(data.temperature);
                console.log(data.gas);
                let gasValue = data.gas ;
                let tempValue = data.temperature ;
                functionShow(gasValue,tempValue) ;
            }
        )
        .catch
        (
            err => 
            {
                console.log("Fetch error:", err);
            }
        );
}, 2000);

function functionShow(gasValue,tempValue)
{
    let temppercent = (tempValue/tempValueMax) * 100 ;
    let gaspercent = (gasValue/gasValueMax) * 100 ;

    if (gaspercent > 100) gaspercent = 100;
    if (temppercent > 100) temppercent = 100;
    
    if (gasValue <= 150) {
        gasBar.style.backgroundColor = "green";   // Good
    }
    else if (gasValue <= 500) {
        gasBar.style.backgroundColor = "yellow";  // Moderate
    }
    else {
        gasBar.style.backgroundColor = "red";     // Poor
    }

    gasBar.style.width = gaspercent + "%" ;
    tempBar.style.width = temppercent + "%" ;
    ActualValuesGas.innerText = gasValue;
    ActualValuesTemp.innerText = tempValue + " °C";
}