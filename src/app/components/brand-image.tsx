'use client'
import React from 'react';
import Image from 'next/image';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';


const logoImg = ['/img/brand/Absolut.png', '/img/brand/Bacardi.png', '/img/brand/Ballantines-Logo.png', '/img/brand/Budweiser.png', '/img/brand/Corona_Extra.png', '/img/brand/Jägermeister.png', '/img/brand/Johnnie-Walker.png', '/img/brand/Royal-challenge.png'];

export default function BrandImage() {
  return (
    <div className="row align-items-center justify-content-center">
      <div className="col-xl-12 col-lg-12 col-md-12 col-12">
        <Swiper
          slidesPerView={6}
          spaceBetween={20}
          modules={[Autoplay]}
          loop={true}
          autoplay={{ delay: 2000, disableOnInteraction: false, }}
          breakpoints={{
            320: { slidesPerView: 2 },
            640: { slidesPerView: 3 },
            1024: { slidesPerView: 6 },
          }}
        >
          {logoImg.map((item, index) => (
            <SwiperSlide className="brand-slide px-3 px-lg-5" key={index}>
              <Image src={item} width={0} height={0} sizes='100vw' style={{ width: '100%', height: 'auto' }} className="light-mode-item img-fluid" alt="brand" />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}
