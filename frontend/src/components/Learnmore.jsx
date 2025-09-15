import React from 'react'
import axios from 'axios'
import { useEffect } from 'react'
import { useState } from 'react'
import { useParams } from 'react-router-dom'

const Learnmore = () => {
    const [details, setDetails] = useState({})
    const { product_id } = useParams();
    console.log("product id is ", product_id)
    useEffect(() => {
        axios.get(`http://localhost:4900/product/learn/${product_id}`)
            .then((res) => {
                setDetails(res.data)
            })
            .catch((err) => {
                console.log(err)
            })
    }, [])
    return (
        <>
            <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center" }}>
                <h2>{details.productTitle}</h2>
                <img src={details.imageUrl} alt="img" />
                <p>{details.productDescription}</p>
                <h4>{details.status}</h4>
            </div>
        </>
    )
}

export default Learnmore