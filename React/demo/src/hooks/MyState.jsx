import React, { useEffect, useState} from 'react'
export default function MyState() {
    const[city,setCity] = useState("Nerul");
    const[age,setAge] = useState(20);

    const handleUpdate = () =>{
        //setCity("Vashi");
        setAge(age+1);
    }

    useEffect(()=>{
        console.log("useeffect call....")
    },[age])
   return(
    <div>
      <h1>City: {city}</h1>
      <h1>Age: {age}</h1>
      <button onClick={handleUpdate}>Age Update</button>
      <button onClick={()=>setCity("Vashi")}>Vashi</button>
      <button onClick={()=>setCity("Seawoods")}>Seawoods</button>
      <button onClick={()=>("Panvel")}>Panvel</button>
      <button onclick={()=>("Thane")}>Thane</button>
      <button onclick={()=>("Nerul")}>Nerul</button>
    </div>
  )
}
