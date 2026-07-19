import React, { useEffect, useState } from 'react'
import "../Styles/Men.css"
import axios from 'axios';
import { Link } from 'react-router-dom';
const Men = () => {

  const [Men, setMen] = useState([]);
  const [error, setError] = useState(null);

  let MEN_URL = "http://localhost:5000/men"

  const MenData = () => {
    axios.get(MEN_URL)
      .then((res) => {
        setMen(res.data)
        setError(null)
      })
      .catch((err) => {
        console.error("Failed to fetch men products", err)
        setError("Failed to load products. Please try again later.")
      })

  }

  useEffect(() => {
    MenData()
  }, [])

  return (
    <div>
      <h1>Medal Worthy Brands To Bag</h1>
      {error && <p className="MEN-error" role="alert">{error}</p>}
      <div className="MEN">

        {Men.map((x) => {
          return (
            <div className="MEN-card">
              <Link to={'/BoysPRO'}>              <img src={x.url} alt="" /></Link>
            </div>
          )
        })}


      </div>
    </div>
  )
}

export default Men