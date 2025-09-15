import React from 'react'
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { useEffect } from 'react';
import { useState } from 'react';
import axios from 'axios'
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../axiosinterceptor';
import { Link } from 'react-router-dom';

const Home = () => {
    // const products=[{
    //     Product_title:"Pears",
    //     Product_description:"advanced technology used by human being",
    //     status:"Inactive",
    //     imageurl:"https://www.vrindasupermart.in/wp-content/uploads/2020/06/Pears-soap.jpg"},

    //     {Product_title:"Lifebuoy",
    //     Product_description:"advanced technology used by human being",
    //     status:"Inactive",
    //     imageurl:"https://m.media-amazon.com/images/I/51v+ef+oWlL._UF1000,1000_QL80_.jpg"},

    //     {Product_title:"Lux",
    //     Product_description:"advanced technology used by human being",
    //     status:"active",

    // ]
    const [products,setProducts]=useState([]);
    const token=localStorage.getItem('token');
    useEffect(()=>{
        axios.get('http://localhost:4900/product/')
        .then((res)=>{
            setProducts(res.data)

        })
        .catch((err)=>{
            console.error(err);
            alert("Invalid credentials or server error");
        })
    },[])
        // function for delete
  const deleteProduct = (id) => {
    axiosInstance.delete('http://localhost:4900/product/delete/' + id)
      .then((res) => {
        window.location.reload()
      })
      .catch((err) => {
        console.log(err)
      })

      //function for update

     
}
 let navigate=useNavigate()
      let updateproduct=(product)=>{
     navigate('/add',{state:{product}})
}
  return (
    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
      {products.map((product, index) => (
        <Card key={index} sx={{ maxWidth: 300,marginTop:5 }}>
          <CardMedia
            component="img"
            height= "140"
            image={product.imageurl}
            title={product.Product_title}
          />
          <CardContent>
            <Typography gutterBottom variant="h5" component="div">
              {product.Product_title}
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              {product.Product_description}
            </Typography>
            <Typography variant="subtitle2" sx={{ mt: 1 }}>
              Status: {product.status}
            </Typography>
          </CardContent>
          <CardActions>
             { token && (
              <>
            <Button size="small"onClick={()=>{updateproduct(product)}} >EDIT</Button>
            <Button size="small" onClick={() => { deleteProduct(product._id) }} color='error'>Delete</Button>
            </>
             )}
            <Link to={`/learnmore/${product._id}`}><Button>Learnmore</Button></Link> 
          </CardActions> 
       </Card>
      ))}
    </div>
  )
}

export default Home
