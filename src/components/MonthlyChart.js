import React from "react";
import { BarChart,Bar,XAxis,YAxis,Tooltip } from "recharts";

function MonthlyChart({expenses}){

const months={};

expenses.forEach(exp=>{
const month=new Date(exp.date).toLocaleString("default",{month:"short"});
if(months[month]){ months[month]+=exp.amount; }
else{ months[month]=exp.amount; }
});

const data=Object.keys(months).map(month=>({
month,
amount:months[month]
}));

return(
<div className="chart">
<h2>Monthly Expenses</h2>
<BarChart width={400} height={300} data={data}>
<XAxis dataKey="month"/>
<YAxis/>
<Tooltip/>
<Bar dataKey="amount"/>
</BarChart>
</div>
);
}

export default MonthlyChart;