'use client';
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { TrendingStoreListData } from '../data/home-data'
import { BsEyeFill, BsGeoAlt, BsPatchCheckFill, BsShareFill, BsStar, BsStarFill, BsSuitHeart, BsTelephone } from 'react-icons/bs'
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

import { IconType } from 'react-icons';

export const useSearchFilter = () => {
    const [searchTerm, setSearchTerm] = useState('');
    return { searchTerm, setSearchTerm };
};

interface trendingStoreListData {
    id: number;
    image: string;
    user: string;
    status: string;
    featured: boolean;
    title: string;
    desc: string;
    call: string;
    loction: string;
    tag: string;
    tagIconStyle: string;
    review: string;
    rating: string;
    ratingRate: string;
    instantBooking: boolean;
}

export default function ExploreListingOne() {
    const [data, setData] = useState<trendingStoreListData[]>([]);
    const { searchTerm, setSearchTerm } = useSearchFilter();

    useEffect(() => {
        fetch('/data/listing.json')
            .then((res) => {
                if (!res.ok) throw new Error('File not found');
                return res.json();
            })
            .then((res) => setData(res))
            .catch((err) => console.error('Error loading listing.json:', err));
    }, []);

    const filteredData = data.filter((item) => {
        if (!searchTerm) return true;
        const searchValue = searchTerm.toLowerCase();
        const itemValues = Object.values(item)
            .filter((val) => typeof val === 'string')
            .join(' ')
            .toLowerCase();
        return itemValues.includes(searchValue);
    });

    return (
        <>
            {/* <div className="mb-4">
                <input
                    type="text"
                    className="form-control"
                    placeholder="Search by any keyword..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div> */}

            <div className="owl-carousel owl-theme itemslider">
                <Swiper
                    slidesPerView={4}
                    spaceBetween={15}
                    loop={true}
                    pagination={true}
                    autoplay={{ delay: 2500, disableOnInteraction: false }}
                    modules={[Autoplay, Pagination]}
                    breakpoints={{
                        320: { slidesPerView: 1 },
                        640: { slidesPerView: 2 },
                        1024: { slidesPerView: 3 },
                        1440: { slidesPerView: 4 },
                    }}
                >
                    {filteredData.length === 0 ? (
                        <SwiperSlide>
                            <div className="text-center">No results found.</div>
                        </SwiperSlide>
                    ) : (
                        filteredData.map((item, index) => {
                            return (
                                <SwiperSlide key={index} style={{ height: '100%' }}>
                                    <div
                                        className="listingitem-container h-100"
                                        style={{
                                            display: 'flex',
                                            flexDirection: 'column',
                                            height: '100%',
                                        }}
                                    >
                                        <div
                                            className="singlelisting-item d-flex flex-column"
                                            style={{
                                                background: '#fff',
                                                border: '1px solid #eee',
                                                borderRadius: '8px',
                                                overflow: 'hidden',
                                                height: '100%',
                                            }}
                                        >
                                            <div style={{ position: 'relative', width: '100%', height: '250px' }}>
                                                <Link href="/business-listing-details-1" className="topLink">
                                                    <div className="position-absolute start-0 top-0 ms-3 mt-3 z-2">
                                                        <div className="d-flex align-items-center gap-2">
                                                            <span
                                                                className={`badge badge-xs ${item.status === 'open' ? 'listOpen' : 'listClose'}`}
                                                            >
                                                                {item.status === 'open' ? 'Open' : 'Closed'}
                                                            </span>
                                                            <span className="badge badge-xs badge-transparent">$$$</span>
                                                            {item.featured && (
                                                                <span className="badge badge-xs badge-transparent d-flex align-items-center">
                                                                    <BsStar className="me-1" />
                                                                    Featured
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>
                                                    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
                                                        <Image
                                                            src={item.image}
                                                            alt="Listing Image"
                                                            fill
                                                            className="img-fluid"
                                                            style={{ objectFit: 'cover' }}
                                                        />
                                                    </div>
                                                </Link>
                                                <div className="position-absolute end-0 bottom-0 me-3 mb-3 z-2">
                                                    <Link
                                                        href="/single-listing-02"
                                                        className="bookmarkList"
                                                        data-bs-toggle="tooltip"
                                                        data-bs-title="Save Listing"
                                                    >
                                                        <BsSuitHeart />
                                                    </Link>
                                                </div>
                                            </div>

                                            <div className="listing-middle-item px-3 py-4" style={{ flexGrow: 1 }}>
                                                <div className="d-flex align-items-start gap-3">
                                                    <div className="listing-avatar flex-shrink-0">
                                                        <Link href="/single-listing-02" className="avatarImg">
                                                            <div className="w-[60px] h-[60px] rounded-full overflow-hidden bg-white">
                                                                <Image
                                                                    src={item.user || '/images/default-avatar.png'}
                                                                    alt="Avatar"
                                                                    fill
                                                                    className="object-cover w-full h-full"
                                                                />
                                                            </div>
                                                        </Link>
                                                    </div>

                                                    <div className="listing-details w-100 mt-2">
                                                        <h4 className="listingTitle mb-1 d-flex align-items-center gap-2">
                                                            <Link href="/single-listing-02" className="titleLink text-dark text-decoration-none">
                                                                {item.title}
                                                            </Link>
                                                            <span className="verified">
                                                                <BsPatchCheckFill className="text-success" />
                                                            </span>
                                                        </h4>
                                                        <p className="mb-2 text-muted small" style={{ lineHeight: 1.4 }}>
                                                            {item.desc}
                                                        </p>
                                                        <div className="listing-info-details d-flex justify-content-between text-muted small">
                                                            <div className="list-calls d-flex align-items-center">
                                                                <BsTelephone className="me-2" />
                                                                {item.call}
                                                            </div>
                                                            <div className="list-distance d-flex align-items-center">
                                                                <BsGeoAlt className="me-2" />
                                                                {item.loction}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                            <div
                                                className="listing-footer-item border-0"
                                                style={{
                                                    padding: '15px 20px',
                                                    backgroundColor: '#f8f9fa',
                                                    borderTop: '1px solid #eee',
                                                }}
                                            >
                                                <div className="d-flex align-items-center justify-content-between gap-2 w-100">

                                                    <div className="catdWraps">
                                                        <Link
                                                            href="/single-listing-01"
                                                            className="d-flex align-items-center justify-content-start gap-2 text-decoration-none text-dark"
                                                        >
                                                            <span
                                                                className={`catIcon ${item.tagIconStyle}`}
                                                                style={{
                                                                    display: 'inline-flex',
                                                                    width: '32px',
                                                                    height: '32px',
                                                                    backgroundColor: '#e9ecef',
                                                                    borderRadius: '50%',
                                                                    alignItems: 'center',
                                                                    justifyContent: 'center',
                                                                    fontSize: '16px',
                                                                }}
                                                            >
                                                            </span>
                                                            <span
                                                                className="catTitle"
                                                                style={{
                                                                    fontWeight: 500,
                                                                    fontSize: '15px',
                                                                }}
                                                            >
                                                                {item.tag}
                                                            </span>
                                                        </Link>
                                                    </div>

                                                    <div className="listing-rates text-end d-flex flex-column align-items-end">
                                                        <span className="d-flex align-items-center gap-1 text-sm" style={{ fontSize: '14px' }}>
                                                            {[...Array(5)].map((_, i) => (
                                                                <BsStarFill className="text-warning" key={i} />
                                                            ))}
                                                        </span>
                                                        <span
                                                            className="text-muted mt-2"
                                                            style={{ fontSize: '13px', color: '#6c757d' }}
                                                        >
                                                            (42 Reviews)
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </SwiperSlide>



                            );
                        })
                    )}
                </Swiper>
            </div>
        </>
    );
}
