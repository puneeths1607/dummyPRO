import { useEffect, useState } from 'react'
import axios from 'axios'

const useFetch = (url, initialValue = []) => {
  const [data, setData] = useState(initialValue)

  useEffect(() => {
    axios.get(url)
      .then((res) => {
        setData(res.data)
      })
      .catch((err) => {
        console.log("some thing went wrong", err)
      })
  }, [url])

  return data
}

export default useFetch
