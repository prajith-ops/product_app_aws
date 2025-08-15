import React from 'react'
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import { Link } from 'react-router-dom';

const Login = () => {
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
      <TextField id="outlined-basic" label="Username" variant="outlined" />
      <TextField id="outlined-basic" label="password" variant="outlined" />
    
      <Button variant="contained" style={{backgroundColor:"orange"}}>Login</Button>
    </Stack>
    </Box>
    </div>
  )
}

export default Login
