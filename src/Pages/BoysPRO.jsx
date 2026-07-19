import "../Styles/BoysPRO.css"
import useFetch from '../hooks/useFetch'

const BoysPRO = () => {

    const Data = useFetch("http://localhost:5001/boys")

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
