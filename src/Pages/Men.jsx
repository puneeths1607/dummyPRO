import "../Styles/Men.css"
import useFetch from '../hooks/useFetch'
import BrandGrid from '../Components/BrandGrid'

const Men = () => {
  const men = useFetch("http://localhost:5000/men")

  return (
    <BrandGrid items={men} className="MEN" title="Medal Worthy Brands To Bag" linkTo="/BoysPRO" />
  )
}

export default Men
