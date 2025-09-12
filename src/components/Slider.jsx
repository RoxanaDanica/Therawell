import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';

export default function Slider( { title, description, image, alt  } ) {
    

    return(
        <Swiper className='relative h-screen overfolw-hidden ' slidesPerView={1} navigation={true} onSlideChange={() => console.log('slide change')} onSwiper={(swiper) => console.log(swiper)} >
            <SwiperSlide> 
                <div className='relative z-[5] h-full'>  
                    <div className='absolute top-1/2 -translate-y-1/2 z-[5] top-[50%] w-full flex justify-center items-center flex-col'>
                        <h3 className='text-start text-3xl'>{title}</h3>
                        <p className='text-start text-lg'>{ description }</p>
                    </div>
                    <div className=' relative w-full h-full'>
                        <img className='w-full h-full object-[100%_25%] object-cover filter grayscale brightness-80' src={image} alt={alt} />
                        <img className='absolute object-[100%_25%] inset-0 w-full h-full object-cover [clip-path:inset(20%_15%_20%_15%)]' src={image} alt={alt} /> 
                    </div>
                </div>
            </SwiperSlide>
        </Swiper> 
    ) 
}
  