import Product from './Product'
import './slideProduct.css'

function SlideProduct() {
  return (
    <div className='slideProduct'>
      <div className= "container">
        <div className= "top_slide">
          <h2>Top Products</h2>
          <p>Check out our most popular products!</p>
        </div>

        <Product />
      </div>


    </div>
  )
}

export default SlideProduct

