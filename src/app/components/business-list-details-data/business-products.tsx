'use client'
import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { BsBasket2Fill } from 'react-icons/bs'

import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules'
import 'swiper/css'

interface MenuItem {
  categoryId: string;
  itemName: string;
  menuImage: string;
  itemPrice: number;
}

interface ProductsProps {
  menuItems: MenuItem[];
}

export default function Products({ menuItems }: ProductsProps) {
  return (
    <div className="listingSingleblock mb-4" id="productss">
      <div className="SingleblockHeader">
        <Link data-bs-toggle="collapse" data-parent="#products" data-bs-target="#products" aria-controls="products" href="#" aria-expanded="false" className="collapsed">
          <h4 className="listingcollapseTitle">Products</h4>
        </Link>
      </div>

      <div id="products" className="panel-collapse collapse show">
        <div className="card-body p-4 pt-2">
          <Swiper
            slidesPerView={3}
            spaceBetween={15}
            modules={[Autoplay, Pagination]}
            pagination={true}
            loop={true}
            autoplay={{ delay: 2000, disableOnInteraction: false }}
            breakpoints={{
              320: { slidesPerView: 1 },
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
              1440: { slidesPerView: 3 },
            }}
          >
            {menuItems?.map((item, index) => (
              <SwiperSlide className="singleItem" key={index}>
                <div className="catalogCard">
                  <div className="catalogThumb position-relative">
                    <div className="position-absolute top-0 start-0 mt-3 ms-3">
                      <span className="badge badge-xs bg-seegreen text-uppercase">{item.categoryId}</span>
                    </div>
                    <Link href="#">
                      <figure className="m-0 ratio ratio-1x1">
                        <Image
                          src={item.menuImage || ""}
                          width={300}
                          height={300}
                          className="img-fluid object-fit-cover rounded-2"
                          alt="Product Thumb"
                          priority={index < 4}
                        />
                      </figure>
                    </Link>
                  </div>

                  <div className="catalogCaps">
                    <div className="d-flex align-items-start justify-content-between gap-2">
                      <div className="catalogProducttitle">
                        <h6 className="lh-base m-0">{item.itemName}</h6>
                        <p className="text-md d-flex align-items-center gap-2 m-0">
                          <span>₹{item.itemPrice.toFixed(2)}</span>
                        </p>
                      </div>
                      <div className="addCart">
                        <Link href="#" className="text-muted-2 square--40 circle bg-light" data-bs-toggle="tooltip" data-bs-title="Add To Cart">
                          <BsBasket2Fill />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </div>
  )
}
