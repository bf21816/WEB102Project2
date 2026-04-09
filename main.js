// Write your JavaScript here

function calculateChange(sale, received) {
    let totalCents = Math.round((sale - received) * 100);
    // calculate the difference, multiply by 100, use Math.round to get an integer(cents)
    if (totalCents < 0) totalCents = Math.abs(totalCents);
    // if you get a negative number, get the absolute value
    let dollar = Math.floor(totalCents/100);
    totalCents %= 100; // remaining cents after taking out dollars
    let quarter = Math.floor(totalCents/25);
    totalCents %= 25;
    let dime = Math.floor(totalCents/10);
    totalCents %= 10;
    let nickel = Math.floor(totalCents/5)
    totalCents %= 5;
    let penny = Math.round(totalCents); // remaining are pennies
    return {dollar, quarter, dime, nickel, penny};
}

function handleClickEvent(){
    let due = document.getElementById('amount-due').value;
    let received = document.getElementById('amount-received').value;

    if (!due || !received){
        alert("Please enter both amount!");
        return;
    }

    let result = calculateChange(due, received);

    document.getElementById('dollars-output').innerText = result.dollar;
    document.getElementById('quarters-output').innerText = result.quarter;
    document.getElementById('dimes-output').innerText = result.dime;
    document.getElementById('nickels-output').innerText = result.nickel;
    document.getElementById('pennies-output').innerText = result.penny;
}

document.getElementById('calculate-change').onclick = handleClickEvent;