import React, { useState }from 'react'
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const [form2,setForm2]=useState({
        email:"",
        password:""
    })
    const navigate=useNavigate()
    function capValue(e){
        e.preventDefault()
        axios.post ('http://localhost:4900/user/login',form2)
        .then((res)=>{
            console.log('Form Submitted: ',form2)
            alert(res.data.message)
            if(res.data.usertoken){
              localStorage.setItem("token",res.data.usertoken);
              navigate('/')
            }
          })
        .catch((err)=>{
            console.error(err)
            alert("Invalid credentials or server")
            navigate('/login')
        })
    }
  return (
    <div style={{marginLeft:550,marginTop:150}}>
       <Box
      component="form"
      sx={{ '& > :not(style)': { m: 1, width: '50ch' } }}
      noValidate
      autoComplete="off"
    >
        <Stack spacing={2}>
        <h2 style={{textAlign:'center'}}>WELCOME</h2>
      <TextField 
      id="outlined-basic" 
      label="Email" 
      variant="outlined"
      value={form2.email}
               onChange={(e)=>{
            setForm2({...form2,email:e.target.value})
          }} />
      <TextField 
      id="outlined-basic" 
      label="password" 
      variant="outlined" 
      type='password'
      value={form2.password}
                  onChange={(e)=>{
            setForm2({...form2,password:e.target.value})
          }}/>
    
      <Button variant="contained" style={{backgroundColor:"orange"}} onClick={capValue}>Login</Button>
    </Stack>
    </Box>
    </div>
  )
}

export default Login
