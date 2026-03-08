import React from "react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

function DownloadReport({expenses}){

const downloadPDF=()=>{

const doc=new jsPDF();
doc.text("Expense Tracker Report",14,20);

const tableColumn=["Title","Category","Type","Amount","Date"];
const tableRows=[];

expenses.forEach(exp=>{
tableRows.push([
exp.title,
exp.category,
exp.type,
"₹"+exp.amount,
exp.date
]);
});

autoTable(doc,{ head:[tableColumn], body:tableRows, startY:30 });
doc.save("expense-report.pdf");
};

return(
<div className="download-report">
<button onClick={downloadPDF}>Download Expense Report (PDF)</button>
</div>
);
}

export default DownloadReport;