import React from "react";
import { motion } from "framer-motion";

function ExpenseItem({expense,deleteExpense,editItem}){

return(
<motion.div
className="expense-item"
initial={{opacity:0,y:20}}
animate={{opacity:1,y:0}}
transition={{duration:0.4}}
>

<div>
<h3>{expense.title}</h3>
<p>{expense.category}</p>
<p>{expense.type}</p>
<p>{expense.date}</p>
</div>

<div>
<h2>₹{expense.amount}</h2>
<button onClick={()=>editItem(expense)}>Edit</button>
<button onClick={()=>deleteExpense(expense.id)}>Delete</button>
</div>

</motion.div>
);
}

export default ExpenseItem;