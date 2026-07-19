import "../Styles/Women.css"
import useFetch from '../hooks/useFetch'
import BrandGrid from '../Components/BrandGrid'

const Women = () => {
  const women = useFetch("http://localhost:5000/women")

  return (
    <BrandGrid items={women} className="WOMEN" title="Medal Worthy Brands To Bag" />
  )
}

export default Women
