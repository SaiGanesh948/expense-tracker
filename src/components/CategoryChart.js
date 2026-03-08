import React from "react";
import { PieChart,Pie,Cell,Tooltip } from "recharts";

function CategoryChart({expenses}){

const data=[];

expenses.forEach(exp=>{
if(exp.type==="Expense"){
const existing=data.find(d=>d.name===exp.category);
if(existing){ existing.value+=exp.amount; }
else{ data.push({name:exp.category,value:exp.amount}); }
}
});

const COLORS=["#4f46e5","#22c55e","#f59e0b","#ef4444","#0ea5e9"];

return(
<div className="chart">
<h2>Category Analytics</h2>
<PieChart width={300} height={300}>
<Pie data={data} dataKey="value" outerRadius={100}>
{data.map((entry,index)=>(
<Cell key={index} fill={COLORS[index % COLORS.length]}/>
))}
</Pie>
<Tooltip/>
</PieChart>
</div>
);
}

export default CategoryChart;