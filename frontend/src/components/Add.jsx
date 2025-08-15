import React, { useState } from 'react';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import axios from 'axios';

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


  const handleSubmit = (e) => {
    e.preventDefault();

    axios.post('http://localhost:4900/product/add', product)
      .then((res) => {
        alert('Product added successfully!');
        setProduct({
          Product_title: '',
          Product_description: '',
          status: '',
          imageurl: ''
        });
      })
      .catch((err) => {
        console.error(err);
        alert('Error adding product');
      });
  };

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


