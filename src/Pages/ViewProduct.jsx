import React, { useState } from 'react'
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { Button } from 'react-bootstrap';
import { useParams } from 'react-router-dom';
import { useEffect } from 'react';

function ViewProduct() {
    //1 get product id from the url
    const {id} = useParams()
    console.log(id); //params ={id:'13}\
    //4 state
    const [products,setProducts]=useState({})
    //2 define url
    const baseUrl = `https://dummyjson.com/products/${id}` 
    

    
    //3 define function fetch data from the url
    const getData = async () =>{
        const response = await fetch(baseUrl)
        console.log(response);
        const productData=await response.json()
        console.log(productData);
        setProducts(productData)
        
    }    
    //4 call the API function
     useEffect(()=>{
            getData()
        })

        
        
    
    
  return (
     <Container>
      <Row>
        <Col>
        <img src={products.thumbnail} height={'300px'} style={{margin:'100px', borderRadius:'10px'}}  alt="" />
        </Col>
        <Col>
        <h1 style={{marginTop:'100px', textAlign:'center'}}>{products.title}</h1>
        <p style={{textAlign:'center'}}>{products.description}</p>
        <h2 style={{marginLeft:'250px'}}>{products.price}</h2>
        <br />
        <Button style={{backgroundColor:'black', color:'white'}}>Add To Wishlist</Button>
        <Button style={{marginLeft:'350px', backgroundColor:'black', color:'white'}}>Add To Cart</Button>
        </Col>
      </Row>
      
    </Container>
  )
}

export default ViewProduct