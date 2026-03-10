import { useEffect, useState } from "react"

let App=()=>{
  let[dt,setDt]=useState(new Date())
  let upddt=()=>{
    setDt(new Date())
  }
  useEffect(()=>{
    let iid=setInterval(upddt,1000)
    return()=>{
      clearInterval(iid)
    }
  },[])
  return(<div>
    {dt.toLocaleTimeString()}
  </div>)
}
export default App
