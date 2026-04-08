import React, { useState } from "react";
import "./style.css";

function Calculator() {

const [amount,setAmount] = useState(500000);
const [rate,setRate] = useState(8);
const [years,setYears] = useState(5);

const [emi,setEmi] = useState(0);
const [interest,setInterest] = useState(0);
const [total,setTotal] = useState(0);

const calculateEMI = () => {

let P = amount;
let r = rate/12/100;
let n = years*12;

let EMI = (P*r*Math.pow(1+r,n))/(Math.pow(1+r,n)-1);

let totalPayment = EMI*n;
let totalInterest = totalPayment-P;

setEmi(EMI.toFixed(2));
setInterest(totalInterest.toFixed(2));
setTotal(totalPayment.toFixed(2));
}

return (

<div className="container">

<h1 className="title">LOAN EMI CALCULATOR</h1>

<div className="card">

<h2>Enter Loan Details</h2>

<label>Loan Amount (₹)</label>
<input
type="number"
value={amount}
onChange={(e)=>setAmount(e.target.value)}
/>

<label>Interest Rate (%)</label>
<input
type="number"
value={rate}
onChange={(e)=>setRate(e.target.value)}
/>

<label>Loan Tenure (Years)</label>

<select
value={years}
onChange={(e)=>setYears(e.target.value)}
>
<option value="1">1</option>
<option value="2">2</option>
<option value="3">3</option>
<option value="4">4</option>
<option value="5">5</option>
<option value="10">10</option>
</select>

<button onClick={calculateEMI}>
Calculate EMI
</button>

</div>

<h2 className="resultTitle">
EMI Calculation Result
</h2>

<div className="resultBox">

<div className="resultCard">
<h3>Monthly EMI</h3>
<p className="green">₹ {emi}</p>
</div>

<div className="resultCard">
<h3>Total Interest</h3>
<p className="orange">₹ {interest}</p>
</div>

<div className="resultCard">
<h3>Total Payment</h3>
<p className="blue">₹ {total}</p>
</div>

</div>

</div>

)

}

export default Calculator;
