import React,{useState,useEffect} from "react";
import { v4 as uuidv4 } from "uuid";

function ExpenseForm({addExpense,editExpense}){

const [title,setTitle]=useState("");
const [amount,setAmount]=useState("");
const [category,setCategory]=useState("Food");
const [type,setType]=useState("Expense");
const [date,setDate]=useState("");

useEffect(()=>{
if(editExpense){
setTitle(editExpense.title);
setAmount(editExpense.amount);
setCategory(editExpense.category);
setType(editExpense.type);
setDate(editExpense.date);
}
},[editExpense]);

const submitHandler=(e)=>{
e.preventDefault();

addExpense({
id: editExpense ? editExpense.id : uuidv4(),
title,
amount:Number(amount),
category,
type,
date
});

setTitle("");
setAmount("");
setDate("");
};

return(
<form className="form" onSubmit={submitHandler}>

<input type="text" placeholder="Title" value={title}
onChange={(e)=>setTitle(e.target.value)} required/>

<input type="number" placeholder="Amount" value={amount}
onChange={(e)=>setAmount(e.target.value)} required/>

<select value={category} onChange={(e)=>setCategory(e.target.value)}>
<option>Food</option>
<option>Travel</option>
<option>Shopping</option>
<option>Bills</option>
<option>Entertainment</option>
</select>

<select value={type} onChange={(e)=>setType(e.target.value)}>
<option>Expense</option>
<option>Income</option>
</select>

<input type="date" value={date}
onChange={(e)=>setDate(e.target.value)} required/>

<button>{editExpense ? "Update" : "Add"}</button>

</form>
);
}

export default ExpenseForm;