// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';
import { Link } from 'react-router-dom'

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-creative';

import { Autoplay, EffectCreative, Pagination } from 'swiper/modules';

function HeroSlider() {
    return (
        <>

            <div className="hero">
                <div className="container">
                    <Swiper
                        loop={true}
                        grabCursor
                        spaceBetween={30}
                        effect={'creative'}
                        navigation={true}
                        pagination={{
                            clickable: true,
                        }}
                        autoplay={{
                            delay: 2500,
                            disableOnInteraction: false,
                        }}
                        creativeEffect={{
                            prev: {
                                shadow: true,
                                translate: [0, 0, -400],
                            },
                            next: {
                                translate: ['100%', 0, 0],
                            },
                        }}
                        modules={[Autoplay, EffectCreative, Pagination]}
                        className="mySwiper"
                    >
                        <SwiperSlide>
                            <div className="content">
                                <h4>Introducing the new</h4>
                                <h3>Microsoft Xbox <br />    360 Controller</h3>
                                <p>Windows Xp/10/7/8 Ps3, Tv Box</p>
                                <Link to="/" className="btn"> Shop Now </Link>
                            </div>
                            <img src="/src/img/banner_Hero1.jpg" alt=" slider hero image" />
                        </SwiperSlide>

                        <SwiperSlide>
                            <div className="content">
                                <h4>Introducing the new</h4>
                                <h3>Cylindrical baffle <br />    9871 Controller</h3>
                                <p>Windows Xp/10/7/8 Ps3, Tv Box</p>
                                <Link to="/" className="btn"> Shop Now </Link>
                            </div>
                            <img src="/src/img/banner_Hero2.jpg" alt=" slider hero image" />
                        </SwiperSlide>

                        <SwiperSlide>
                            <div className="content">
                                <h4>Introducing the new</h4>
                                <h3>IBod <br />    234 Controller</h3>
                                <p>Windows Xp/10/7/8 Ps3, Tv Box</p>
                                <Link to="/" className="btn"> Shop Now </Link>
                            </div>
                            <img src="/src/img/banner_Hero3.jpg" alt=" slider hero image" />
                        </SwiperSlide>
                    </Swiper>

                </div>
            </div>

        </>

    )
}

export default HeroSlider

