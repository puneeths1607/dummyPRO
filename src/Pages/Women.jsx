import React, { useEffect, useState } from 'react'
import "../Styles/Women.css"
import axios from 'axios';
const Women = () => {
    const [WoMen, setWoMen] = useState([]);

  let WOMEN_URL = "http://localhost:5000/women";

  const WOMenData = () => {
    axios.get(WOMEN_URL)
      .then((res) => {
        // console.log(res.data)
        setWoMen(res.data)
      })
      .catch((err) => {
        console.log("some thing went wrong", err)
      })

  }

    useEffect(() => {
      WOMenData()
    }, [])
  
  return (
     <div>
      <h1>Medal Worthy Brands To Bag</h1>
      <div className="WOMEN">

        {WoMen.map((x) => {
          return (
            <div className="WOMEN-card">
              <img src={x.url} alt="" />
            </div>
          )
        })}


      </div>
    </div>
  )
}

export default Women