import { Link } from 'react-router-dom'

const BrandGrid = ({ items, className, title, linkTo }) => {
  return (
    <div>
      {title && <h1>{title}</h1>}
      <div className={className}>
        {items.map((item) => {
          const image = <img src={item.url} alt="" />
          return (
            <div key={item.id} className={`${className}-card`}>
              {linkTo ? <Link to={linkTo}>{image}</Link> : image}
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default BrandGrid
