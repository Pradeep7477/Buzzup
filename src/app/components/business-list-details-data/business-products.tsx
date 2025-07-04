'use client'
import React from 'react'
import Link from 'next/link';
import Image from 'next/image';

import { BsBasket2Fill } from 'react-icons/bs'

import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';

interface Data {
    image: string;
    status: string;
    title: string;
    value: string;
    offerValue: string;
    offer: boolean;
}

const data = [
    {
        image: '/img/drink-bottle-1.jpg',
        status: 'Sold',
        title: 'Old Monk Rum 750ml',
        value: '₹574.00',
        offerValue: '-30% Off',
        offer: false
    },
    {
        image: '/img/drink-bottle-2.jpg',
        status: 'Hot',
        title: 'Kingfisher Premium Beer',
        value: '₹296.00',
        offerValue: '-30% Off',
        offer: true
    },
    {
        image: '/img/drink-bottle-3.jpg',
        status: 'New',
        title: 'Sula Chenin Blanc Wine',
        value: '₹524.00',
        offerValue: '-30% Off',
        offer: false
    },
    {
        image: '/img/drink-bottle-4.jpg',
        status: 'Hot',
        title: 'Jack Daniel\'s Whiskey 750ml',
        value: '₹3,560.00',
        offerValue: '-28% Off',
        offer: true
    },
    {
        image: '/img/drink-bottle-5.jpg',
        status: 'New',
        title: 'Budweiser Magnum Can 500ml',
        value: '₹412.00',
        offerValue: '-30% Off',
        offer: false
    },
    {
        image: '/img/drink-bottle-6.jpg',
        status: 'Hot',
        title: 'Bacardi White Rum 750ml',
        value: '₹505.00',
        offerValue: '-25% Off',
        offer: true
    },
];


export default function Products() {
    return (
        <div className="listingSingleblock mb-4" id="productss">
            <div className="SingleblockHeader">
                <Link data-bs-toggle="collapse" data-parent="#products" data-bs-target="#products" aria-controls="products" href="#" aria-expanded="false" className="collapsed"><h4 className="listingcollapseTitle">Products</h4></Link>
            </div>

            <div id="products" className="panel-collapse collapse show">
                <div className="card-body p-4 pt-2">
                    <Swiper
                        slidesPerView={3}
                        spaceBetween={15}
                        modules={[Autoplay, Pagination]}
                        pagination={true}
                        loop={true}
                        autoplay={{ delay: 2000, disableOnInteraction: false, }}
                        breakpoints={{
                            320: { slidesPerView: 1 },
                            640: { slidesPerView: 2 },
                            1024: { slidesPerView: 3 },
                            1440: { slidesPerView: 3 },
                        }}
                    >
                        {data.map((item: Data, index: number) => {
                            return (
                                <SwiperSlide className="singleItem" key={index}>
                                    <div className="catalogCard">
                                        <div className="catalogThumb position-relative">
                                            {item.status === "Sold" &&
                                                <div className="position-absolute top-0 start-0 mt-3 ms-3"><span className="badge badge-xs bg-dark text-uppercase">Sold</span></div>
                                            }
                                            {item.status === "Hot" &&
                                                <div className="position-absolute top-0 start-0 mt-3 ms-3"><span className="badge badge-xs bg-danger text-uppercase">Hot</span></div>
                                            }
                                            {item.status === "New" &&
                                                <div className="position-absolute top-0 start-0 mt-3 ms-3"><span className="badge badge-xs bg-seegreen text-uppercase">New</span></div>
                                            }
                                            <Link href="#">
                                                <figure className="m-0 ratio ratio-1x1">
                                                    <Image
                                                        src={item.image}
                                                        width={300}
                                                        height={300}
                                                        className="img-fluid object-fit-cover rounded-2" alt="Product Thumb"
                                                        priority={index < 4}
                                                    />
                                                </figure>
                                            </Link>
                                        </div>

                                        <div className="catalogCaps">
                                            <div className="d-flex align-items-start justify-content-between gap-2">
                                                <div className="catalogProducttitle">
                                                    <h6 className="lh-base m-0">{item.title}</h6>
                                                    <p className="text-md d-flex align-items-center gap-2 m-0"><span>{item.value}</span>{item.offer && <span className="text-success">{item.offerValue}</span>}</p>
                                                </div>
                                                <div className="addCart">
                                                    <Link href="#" className="text-muted-2 square--40 circle bg-light" data-bs-toggle="tooltip" data-bs-title="Add To Cart"><BsBasket2Fill /></Link>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </SwiperSlide>
                            )
                        })}
                    </Swiper>
                </div>
            </div>
        </div>
    )
}
