import React from "react";

function SummaryCards({expenses}){

let income=0;
let expense=0;

expenses.forEach(item=>{
if(item.type==="Income"){ income+=item.amount; }
else{ expense+=item.amount; }
});

return(
<div className="summary">

<div className="card">
<h3>Total Income</h3>
<h1>₹{income}</h1>
</div>

<div className="card">
<h3>Total Expense</h3>
<h1>₹{expense}</h1>
</div>

</div>
);
}

export default SummaryCards;