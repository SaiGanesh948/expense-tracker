import React from "react";
import { FaHome, FaWallet, FaChartPie } from "react-icons/fa";

function Sidebar(){

const scrollToSection = (id) => {
document.getElementById(id).scrollIntoView({
behavior: "smooth"
});
};

return(

<div className="sidebar">

<h2 className="logo">💰 Finance</h2>

<ul>

<li onClick={() => scrollToSection("dashboard")}>
<FaHome/> Dashboard
</li>

<li onClick={() => scrollToSection("expenses")}>
<FaWallet/> Expenses
</li>

<li onClick={() => scrollToSection("analytics")}>
<FaChartPie/> Analytics
</li>

</ul>

</div>

);

}

export default Sidebar;