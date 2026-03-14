import { useState } from "react"

export default function Login(){

const [username,setUsername]= useState("")
const [password,setPassword]= useState("")

const login = async ()=>{
    const res = await fetch("http://localhost:8000/login",{
        method:"POST",
        headers:{
        "Content-Type":"application/json"
        },
        body:JSON.stringify({
            username,
            password
        })
    })

    const data = await res.json()
    localStorage.setItem("user",JSON.stringify(data))
    window.location.href="/"
}

return(
    <div className="container login mt-5 mb-5">

        <h2 className="text-white py-4">Login</h2>

        <input
            className="form-control mb-3"
            placeholder="username"
            onChange={(e)=>setUsername(e.target.value)}
        />

        <input
            type="password"
            className="form-control mb-3"
            placeholder="password"
            onChange={(e)=>setPassword(e.target.value)}
        />

        <button className="btn btn-success" onClick={login}>
            Login
        </button>

    </div>

    )
}