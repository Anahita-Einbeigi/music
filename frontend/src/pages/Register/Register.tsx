import { useState } from "react"

export default function Register(){

    const [firstName,setFirstName]=useState("")
    const [lastName,setLastName]=useState("")
    const [username,setUsername]=useState("")
    const [password,setPassword]=useState("")

    const register = async ()=>{

        await fetch("http://localhost:8000/register",{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({
                first_name:firstName,
                last_name:lastName,
                username,
                password
            })

        })
        window.location.href="/login"
    }

    return(

        <div className="container register mt-5 mb-5">

            <h2 className="text-white py-4">Register</h2>

            <input className="form-control mb-3" placeholder="First Name"
            onChange={(e)=>setFirstName(e.target.value)}/>

            <input className="form-control mb-3" placeholder="Last Name"
            onChange={(e)=>setLastName(e.target.value)}/>

            <input className="form-control mb-3" placeholder="Username"
            onChange={(e)=>setUsername(e.target.value)}/>

            <input type="password" className="form-control mb-3"
            placeholder="Password"
            onChange={(e)=>setPassword(e.target.value)}/>

            <button className="btn btn-success" onClick={register}>
            Register
            </button>

        </div>

    )}