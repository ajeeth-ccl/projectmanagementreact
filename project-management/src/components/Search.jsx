import { useState,useEffect } from "react"

export default function Search({value,onChange,placeholder = "search...."}){
    const[input,setInput] = useState(value)
    useEffect(()=>{
        const timer = setTimeout(()=>{
            onChange(input)
        },500)
        return ()=>clearTimeout(timer)
    },[input])
return(
    <div className="search-bar">
<input type="text"
           value={input}
           onChange={(e)=>setInput(e.target.value)}
           placeholder={placeholder}
           className="search-input"
           />
    </div>
    

)

}