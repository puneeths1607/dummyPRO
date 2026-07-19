import React, { useEffect, useState } from 'react'
import "../Styles/Women.css"
import axios from 'axios';
const Women = () => {
    const [WoMen, setWoMen] = useState([]);
    const [error, setError] = useState(null);

  let WOMEN_URL = "http://localhost:5000/women";

  const WOMenData = () => {
    axios.get(WOMEN_URL)
      .then((res) => {
        setWoMen(res.data)
        setError(null)
      })
      .catch((err) => {
        console.error("Failed to fetch women products", err)
        setError("Failed to load products. Please try again later.")
      })

  }

    useEffect(() => {
      WOMenData()
    }, [])
  
  return (
     <div>
      <h1>Medal Worthy Brands To Bag</h1>
      {error && <p className="WOMEN-error" role="alert">{error}</p>}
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