import React from "react";
import { PieChart,Pie,Cell,Tooltip } from "recharts";

function IncomeExpenseChart({expenses}){

let income=0;
let expense=0;

expenses.forEach(item=>{
if(item.type==="Income"){ income+=item.amount; }
else{ expense+=item.amount; }
});

const data=[
{name:"Income",value:income},
{name:"Expense",value:expense}
];

const COLORS=["#22c55e","#ef4444"];

return(
<div className="chart">
<h2>Income vs Expense</h2>
<PieChart width={300} height={300}>
<Pie data={data} dataKey="value" outerRadius={100}>
{data.map((entry,index)=>(
<Cell key={index} fill={COLORS[index]}/>
))}
</Pie>
<Tooltip/>
</PieChart>
</div>
);
}

export default IncomeExpenseChart;