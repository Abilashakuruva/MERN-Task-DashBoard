import React,{useState} from 'react'
import { API_URL } from './data/ApiPath'
import { useNavigate } from 'react-router-dom'

const Login = () => {
  const[email,setEmail]=useState("")
  const[password,setPassword]=useState("")

  const navigate = useNavigate(); 

  const loginHandler=async(e)=>{
      e.preventDefault();
      try{
        const response=await fetch(`${API_URL}/user/login`,{
          method:'POST',
          headers:{
            'Content-Type':'application/json'
          },
          body:JSON.stringify({email,password})
          });
          const data=await response.json();
          if(response.ok){
            console.log(data)

            localStorage.setItem("token", data.token);
  localStorage.setItem("role", data.user.role);
  localStorage.setItem("userId", data.user.id);

            alert("Login Successfully")
            setEmail("");
            setPassword("");

            navigate('/dashboard')
          }
      }catch(error){
        console.error("login fail",error)
        alert("login failed")
      }
    }

  return (
    <form className='authform' onSubmit={loginHandler}>
    <h1>Already have an account</h1>
    

    <label> Email </label>
    <input type='email' name='email' value={email} onChange={(e)=>setEmail(e.target.value)} placeholder='enter your email'/>
    <label> Password </label>
    <input type='password' name='password' value={password} onChange={(e)=>setPassword(e.target.value)} placeholder='enter your password'/>

    
    <button type="submit">Sign In</button>
    <p>Don't have an account? <a href="/register">Sign Up</a></p>

</form>
  )
}

export default Login
