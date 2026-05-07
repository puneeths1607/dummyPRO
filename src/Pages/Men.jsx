import React, { useEffect, useState } from 'react'
import "../Styles/Men.css"
import axios from 'axios';
import { Link } from 'react-router-dom';
const Men = () => {

  const [Men, setMen] = useState([]);

  console.log(Men)
  let MEN_URL = "http://localhost:5000/men"

  const MenData = () => {
    axios.get(MEN_URL)
      .then((res) => {
        // console.log(res.data)
        setMen(res.data)
      })
      .catch((err) => {
        console.log("some thing went wrong", err)
      })

  }

  useEffect(() => {
    MenData()
  }, [])

  return (
    <div>
      <h1>Medal Worthy Brands To Bag</h1>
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