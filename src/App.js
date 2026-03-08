import React,{useState,useEffect} from "react";
import Header from "./components/Header";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import SummaryCards from "./components/SummaryCards";
import CategoryChart from "./components/CategoryChart";
import MonthlyChart from "./components/MonthlyChart";
import IncomeExpenseChart from "./components/IncomeExpenseChart";
import Sidebar from "./components/Sidebar";
import DownloadReport from "./components/DownloadReport";
import SearchBar from "./components/SearchBar";
import "./styles/style.css";

function App(){

const [expenses,setExpenses]=useState([]);
const [search,setSearch]=useState("");
const [editExpense,setEditExpense]=useState(null);
const [page,setPage]=useState("dashboard");

useEffect(()=>{
const data=JSON.parse(localStorage.getItem("expenses"));
if(data){ setExpenses(data); }
},[]);

useEffect(()=>{
localStorage.setItem("expenses",JSON.stringify(expenses));
},[expenses]);

const addExpense=(expense)=>{
if(editExpense){
setExpenses(expenses.map(exp=>exp.id===editExpense.id ? expense : exp));
setEditExpense(null);
}else{
setExpenses([...expenses,expense]);
}
};

const deleteExpense=(id)=>{
setExpenses(expenses.filter(exp=>exp.id!==id));
};

const editItem=(expense)=>{
setEditExpense(expense);
};

const filteredExpenses=expenses.filter(exp=>
exp.title.toLowerCase().includes(search.toLowerCase())
);

return (

<div className="dashboard">

<Sidebar />

<div className="main">

<div id="dashboard">
<Header />
<SummaryCards expenses={expenses} />
</div>

<div id="analytics" className="charts">
<CategoryChart expenses={expenses} />
<MonthlyChart expenses={expenses} />
<IncomeExpenseChart expenses={expenses} />
</div>

<div id="expenses">

<SearchBar search={search} setSearch={setSearch} />

<ExpenseForm addExpense={addExpense} editExpense={editExpense} />

<DownloadReport expenses={expenses} />

<ExpenseList
expenses={filteredExpenses}
deleteExpense={deleteExpense}
editItem={editItem}
/>

</div>

</div>

</div>

);
}

export default App;