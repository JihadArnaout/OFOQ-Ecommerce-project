import { FaStar, FaRegStarHalfStroke } from "react-icons/fa6";
import { FaHeart , FaShare, FaCartPlus  } from "react-icons/fa";




function Product({item}) {
  console.log(item);
  
  return (
    <div className='product'> 
      <div className= "img-product">
        <img src={item.images[0]} alt="" />
      </div>

      <p className="name-product">{item.title}</p>

        <div className="stars">
          <FaStar />
          <FaStar />
          <FaStar />
          <FaStar />
          <FaRegStarHalfStroke />
        </div>

        <p className="price"><span>$ {item.price}</span></p>

        <div className="icons">
          <span> <FaCartPlus /> </span>
          <span> <FaHeart
           /> </span>
          <span> <FaShare /> </span>
        </div>
      
    </div>
  )
}

export default Product


