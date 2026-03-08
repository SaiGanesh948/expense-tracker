import React from "react";

function DarkModeToggle({dark,setDark}){

return(

<button
onClick={()=>setDark(!dark)}
className="dark-btn"
>

{dark ? "☀ Light Mode" : "🌙 Dark Mode"}

</button>

);

}

export default DarkModeToggle;