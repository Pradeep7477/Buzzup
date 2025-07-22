'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';

import {
    BsGeoAlt,
    BsPatchCheckFill,
    BsStar,
    BsStarFill,
    BsSuitHeart,
    BsTelephone,
} from 'react-icons/bs';
import { FaWineBottle } from 'react-icons/fa'; // default icon
import { GetMatchingBusinessList } from '@/app/services/business-services';

interface Business {
    id: string;
    name: string;
    description: string;
    phoneNumber: string | null;
    averageRattings: number;
    noOfUsers: number;
    logoImageUrl: string;
    address: {
        address: string;
        city: string;
        stateId: string;
        countryId: string;
        zipcode: string;
        longitude: number;
        latitude: number;
    };
}

export default function List({ businessTypeId }: { businessTypeId: number }) {
    const [businesses, setBusinesses] = useState<Business[]>([]);

    useEffect(() => {
        if (businessTypeId) {
            GetMatchingBusinessList(businessTypeId)
                .then((res: any) => {
                    if (res) {
                        console.log('GetMatchingBusinessList response:', res); // ✅ log it
                        setBusinesses(res);
                    } else {
                        console.warn('No data returned or not successful');
                    }
                })
                .catch((err) => console.error('API Error:', err));
        }
    }, [businessTypeId]);


    return (
        <div className="listingSingleblock">
            <div className="SingleblockHeader">
                <Link
                    data-bs-toggle="collapse"
                    data-parent="#similar"
                    data-bs-target="#similar"
                    aria-controls="similar"
                    href="#"
                    aria-expanded="false"
                    className="collapsed"
                >
                    <h4 className="listingcollapseTitle">Similar Lists</h4>
                </Link>
            </div>

            <div id="similar" className="panel-collapse collapse show">
                <div className="card-body p-4 pt-2">
                    {businesses.length === 0 ? (
                        <div>No similar businesses found.</div>
                    ) : (
                        <Swiper
                            slidesPerView={2}
                            spaceBetween={15}
                            modules={[Autoplay, Pagination]}
                            pagination={true}
                            loop={true}
                            autoplay={{ delay: 2000, disableOnInteraction: false }}
                            breakpoints={{
                                320: { slidesPerView: 1 },
                                640: { slidesPerView: 2 },
                                1024: { slidesPerView: 2 },
                                1440: { slidesPerView: 2 },
                            }}
                        >
                            {businesses.map((item, index) => {
                                return (
                                    <SwiperSlide className="singleItem" key={index}>
                                        <div className="listingitem-container">
                                            <div className="singlelisting-item bg-light border-0">
                                                <div className="listing-top-item">
                                                    <div className="position-absolute end-0 top-0 me-3 mt-3 z-2">
                                                        <Link href="#" className="bookmarkList">
                                                            <BsSuitHeart className="m-0" />
                                                        </Link>
                                                    </div>
                                                    <Link href="#" className="topLink">
                                                        <div className="position-absolute start-0 top-0 ms-3 mt-3 z-2">
                                                            <div className="d-flex align-items-center justify-content-start gap-2">
                                                                <span className="badge badge-xs text-uppercase listOpen">
                                                                    Open
                                                                </span>
                                                                <span className="badge badge-xs badge-transparent">
                                                                    $$$
                                                                </span>
                                                                <span className="badge badge-xs badge-transparent">
                                                                    <BsStar className="mb-0 me-1" />
                                                                    Featured
                                                                </span>
                                                            </div>
                                                        </div>
                                                        <Image
                                                            src={item.logoImageUrl}
                                                            width={0}
                                                            height={0}
                                                            sizes="100vw"
                                                            style={{ width: '100%', height: '100%' }}
                                                            className="img-fluid"
                                                            alt="Listing Image"
                                                        />
                                                    </Link>
                                                    <div className="opssListing position-absolute start-0 bottom-0 ms-3 mb-4 z-2">
                                                        <div className="d-flex align-items-center justify-content-between gap-2">
                                                            <div className="listing-avatar">
                                                                <Link href="#" className="avatarImg">
                                                                    <Image
                                                                        src={item.logoImageUrl}
                                                                        width={0}
                                                                        height={0}
                                                                        sizes="100vw"
                                                                        style={{ width: '100%', height: '100%' }}
                                                                        className="img-fluid circle"
                                                                        alt="Avatar"
                                                                    />
                                                                </Link>
                                                            </div>
                                                            <div className="listing-details">
                                                                <h4 className="listingTitle">
                                                                    <Link href="#" className="titleLink">
                                                                        {item.name}
                                                                        <span className="verified">
                                                                            <BsPatchCheckFill className="m-0" />
                                                                        </span>
                                                                    </Link>
                                                                </h4>
                                                                <div className="list-infos">
                                                                    <div className="gap-3 mt-1">
                                                                        <div className="list-distance text-light d-flex align-items-center">
                                                                            <BsGeoAlt className="mb-0 me-2" />
                                                                            {item.address.city}
                                                                        </div>
                                                                        {item.phoneNumber && (
                                                                            <div className="list-calls text-light hide-mob mt-1 d-flex align-items-center">
                                                                                <BsTelephone className="mb-0 me-2" />
                                                                                {item.phoneNumber}
                                                                            </div>
                                                                        )}
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="listing-footer-item border-0">
                                                    <div className="d-flex align-items-center justify-content-between gap-2">
                                                        <div className="catdWraps">
                                                            <div className="flex-start">
                                                                <Link
                                                                    href="#"
                                                                    className="d-flex align-items-center justify-content-start gap-2"
                                                                >
                                                                    <span className="tagIconStyle">
                                                                        <FaWineBottle />
                                                                    </span>
                                                                    <span className="catTitle">Bar & Lounge</span>
                                                                </Link>
                                                            </div>
                                                        </div>
                                                        <div className="listing-rates">
                                                            <span className="d-flex align-items-center justify-content-start gap-1 text-sm">
                                                                {[...Array(5)].map((_, i) => (
                                                                    <BsStarFill key={i} className="mb-0 text-warning" />
                                                                ))}
                                                            </span>
                                                            <span className="text-md text-muted-2 hide-mob mt-2">
                                                                ({item.noOfUsers} Reviews)
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </SwiperSlide>
                                );
                            })}
                        </Swiper>
                    )}
                </div>
            </div>
        </div>
    );
}
