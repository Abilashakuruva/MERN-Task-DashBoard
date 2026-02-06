import React,{useState} from 'react'
import { API_URL } from './data/ApiPath';


const Register = () => {
  const[name,setName]=useState("");
  const[email,setEmail]=useState("")
  const[password,setPassword]=useState("")

  const handleSubmit=async(e)=>{
    e.preventDefault();
    try{
      const response=await fetch(`${API_URL}/user/register`,{
        method:'POST',
        headers:{
          'Content-Type':'application/json'
        },
        body:JSON.stringify({name,email,password})
        });
        const data=await response.json();
        if(response.ok){
          console.log(data)
          alert("User register Successfully")
          setName("");
          setEmail("");
          setPassword("");
        }
    }catch(error){
      console.error("register fail",error)
      alert("Register failed")
    }
  }

  return (
    <form className='authform' onSubmit={handleSubmit}>
        <h1>Create an account</h1>
        <label> Name </label>
        <input type='name' name='name' value={name} onChange={(e)=>setName(e.target.value)} placeholder='enter your name'/>
        <label> Email </label>
        <input type='email' name='email' value={email} onChange={(e)=>setEmail(e.target.value)} placeholder='enter your email'/>
        <label> Password </label>
        <input type='password' name='password' value={password} onChange={(e)=>setPassword(e.target.value)} placeholder='enter your password'/>

        <button type="submit">Sign Up</button>
        <p>Already have an account? <a href="/">Sign In</a></p>

    </form>
   
  )
}

export default Register
