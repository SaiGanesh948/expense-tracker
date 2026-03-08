import React from "react";
import ExpenseItem from "./ExpenseItem";

function ExpenseList({expenses,deleteExpense,editItem}){

return(
<div className="expense-list">
{expenses.map(expense=>(
<ExpenseItem
key={expense.id}
expense={expense}
deleteExpense={deleteExpense}
editItem={editItem}
/>
))}
</div>
);
}

export default ExpenseList;