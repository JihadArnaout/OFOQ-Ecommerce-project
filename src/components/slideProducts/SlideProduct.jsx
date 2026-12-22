import Product from './Product'
import './SlideProduct.css'
import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/navigation';

// import required modules
import { Pagination, Navigation } from 'swiper/modules';

function SlideProduct({data, title}) {

  console.log(data);
  

  return (
    <div className='slideProduct'>
      <div className= "container">
        <div className= "top_slide">
          <h2> {title} </h2>
          <p>Check out our most popular products!</p>
        </div>

        <Swiper
          slidesPerView={5}
          spaceBetween={30}
          navigation={true}
          modules={[Pagination, Navigation]}
          className="mySwiper">
 
            {data.map((item) => {
              return(
                <SwiperSlide><Product item={item}/></SwiperSlide>
              )
            })}

        </Swiper>

      </div>

    </div>
  )
}

export default SlideProduct

