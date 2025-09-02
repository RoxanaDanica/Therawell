import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';

export default function Slider( { slidesData } ) {
    const slides = slidesData.map(slide => 
    <SwiperSlide> 
        <div className='relative z-[5] w-[1280px] m-auto top-[50%] left-0 h-full'>
            <h3 className='w-[600px] text-start text-3xl'>{slide.title}</h3>
            <p className='w-[390px] text-start text-lg'>{ slide.description }</p>
        </div>
        <img className='absolute w-full h-full top-0 left-0 right-0 object-cover' src={slide.image} alt={slide.alt} />
    </SwiperSlide>)

    return(
        <Swiper className='relative h-screen overfolw-hidden' slidesPerView={1} navigation={true} onSlideChange={() => console.log('slide change')} onSwiper={(swiper) => console.log(swiper)} >
            {slides}
        </Swiper> 
    ) 
}
