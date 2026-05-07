import React, { useEffect, useState } from 'react'
import axios from 'axios';

import "../Styles/BoysPRO.css"

const BoysPRO = () => {

    let [Data, setData] = useState([]);

    let URL = "http://localhost:5001/boys"


    console.log(Data);

    const BoysPROData = () => {
        axios.get(URL)
            .then((res) => {
                setData(res.data)
            })
            .catch(() => {
                console.log("something went wrong");
            })
    }

    useEffect(() => {
        BoysPROData()
    }, [])


    return (
        <div className='BoysPRO-container'>

            {Data.map((x) => {
                return (
                    <div key={x.id} className='BoysPRO-card'>

                        <div className='BoysPRO-card-p1'>
                            <img src={x.image} alt="" style={{ height: "100%", width: "100%" }} />
                        </div>
                        <div className='BoysPRO-card-p2'>
                            <b>{x.brand}</b>
                            <br />
                            <i>{x.name}</i>
                            <br />
                            <strong style={{color:"red"}}>PRICE : MRP  <strike> {x.price}</strike>  <b>{`${x.price}*${100} `}</b> </strong>



                        </div>
                        <div className='BoysPRO-card-p3'>
                            <mark>
                                {x.description}
                            </mark>

                         <button className='ADDtoCart' >ADD TO CART 🛍️</button>

                        </div>

                    </div>
                )

            })}



        </div>
    )
}

export default BoysPRO