import React, { useState,useEffect } from 'react';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import axios from 'axios';
import { useNavigate,useLocation } from 'react-router-dom';
import axiosInstance from '../axiosinterceptor';

const Add = () => {
  const [product, setProduct] = useState({
    Product_title: '',
    Product_description: '',
    status: '',
    imageurl: ''
  });


  const handleChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value
    });
  };




  const handleSubmit=(e)=>{
    e.preventDefault()
    if(location.state!=null){
        axiosInstance.put('http://localhost:4900/product/update/'+location.state.product._id,product)
        .then((res)=>{
          setProduct({
        Product_title:"",
        Product_description:"",
        status:"",
        imageurl:""
      })
          navigate('/')
        })
        .catch((err)=>{
          console.error(err)
        })
    }else{
      axiosInstance.post('http://localhost:4900/product/add',product)
      .then((res)=>{
      setProduct({
        Product_title:"",
        Product_description:"",
        status:"",
        imageurl:""
      })
      navigate('/')
    })
    .catch((err)=>{
      console.error(err)
    })
    }
  }
  
  let location = useLocation();//to track current location 
  const navigate = useNavigate(); 
  useEffect(()=>{
    if(location.state!=null){
      setProduct({...product,
        Product_title:location.state.product.Product_title,
        Product_description:location.state.product.Product_description,
        status:location.state.product.status,
        imageurl:location.state.product.imageurl

      })

    }
  },[])

  return (
    <div style={{ marginLeft: 550, marginTop: 150 }}>
      <Box
        component="form"
        sx={{ '& > :not(style)': { m: 1, width: '50ch' } }}
        autoComplete="off"
        onSubmit={handleSubmit}
      >
        <Stack spacing={2}>
          <h2 style={{ textAlign: 'center' }}>Add Product</h2>

          <TextField
            label="Product Title"
            variant="standard"
            name="Product_title"
            value={product.Product_title}
            onChange={handleChange}
            required
          />
          <TextField
            label="Product Description"
            variant="standard"
            name="Product_description"
            value={product.Product_description}
            onChange={handleChange}
            required
          />
          <TextField
            label="Status"
            variant="standard"
            name="status"
            value={product.status}
            onChange={handleChange}
            required
          />
          <TextField
            label="Image URL"
            variant="standard"
            name="imageurl"
            value={product.imageurl}
            onChange={handleChange}
            required
          />

          <Button type="submit" variant="contained" style={{ backgroundColor: "orange" }}>
            ADD
          </Button>
        </Stack>
      </Box>
    </div>
  );
};

export default Add;


