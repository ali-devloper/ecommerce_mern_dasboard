import React from 'react'
import { useState,useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

function Login() {

    
    const navigate = useNavigate()

    const [email,setEmail] = useState('')
    const [password,setPassword] = useState('')
   useEffect(()=>{
      const isAuthed = localStorage.getItem('user');
      if(isAuthed)
      {
        navigate('/')
      }
  
    
     },[])
  
const handleLogin = async ()=>{
    let result = await fetch('http://localhost:5000/login',{
        method:'post',
        body:JSON.stringify({email,password}),
        headers:{
            'Content-Type':'application/json'
        }
    })
    result = await result.json()
    if(result.auth)
    {
        localStorage.setItem("user",JSON.stringify(result.user))
        localStorage.setItem("token",JSON.stringify(result.auth))
        navigate('/')
    }
       else
      {
        alert('Please Enter correct credential')
      }
  

}
  return (
    <div className="signup-wrapper">
      <h1 className="mb-5 mt-3">Login</h1>


      <input
        type="email"
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Enter Email"
        value={email}
      />

      <input
        type="password"
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Enter Password"
        value={password}
      />

      <button
        type="button"
        className="btn btn-primary w-25 m-auto"
        onClick={handleLogin}
      >
        Log In
      </button>
    </div>
  )
}

export default Login
