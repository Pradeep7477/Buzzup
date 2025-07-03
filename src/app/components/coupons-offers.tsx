'use client'
import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { couponlistData } from '../data/home-data'
import { BsEyeFill, BsGeoAlt, BsPatchCheckFill, BsShareFill, BsStar, BsSuitHeart, BsTelephone } from 'react-icons/bs'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay } from 'swiper/modules'
import 'swiper/css'
import { IconType } from 'react-icons'

interface couponlistData {
    id: number;
    image: string;
    user: string;
    validity: string;
    featured: boolean;
    title: string;
    desc: string;
    call: string;
    loction: string;
    tag: string;
    tagIcon: IconType;
    tagIconStyle: string;
    review: string;
    rating: string;
    ratingRate: string;
    instantBooking: boolean;
    couponCode: string;
}

export default function CouponsListing() {
    const [selectedCoupon, setSelectedCoupon] = useState<couponlistData | null>(null)

    useEffect(() => {
        const tooltipTriggerList = Array.from(document.querySelectorAll('[data-bs-toggle="tooltip"]'))
        tooltipTriggerList.forEach((tooltipTriggerEl) => {
            new (window as any).bootstrap.Tooltip(tooltipTriggerEl)
        })
    }, [])

    const openModal = (coupon: couponlistData) => {
        setSelectedCoupon(coupon)
        const modal = new (window as any).bootstrap.Modal(document.getElementById('couponModal'))
        modal.show()
    }

    return (
        <>
            <div className="row align-items-center justify-content-center">
                <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12">
                    <div className="owl-carousel owl-theme itemslider">
                        <Swiper
                            slidesPerView={4}
                            spaceBetween={15}
                            modules={[Autoplay]}
                            loop={true}
                            autoplay={{ delay: 2000, disableOnInteraction: false, }}
                            breakpoints={{
                                320: { slidesPerView: 1 },
                                640: { slidesPerView: 2 },
                                1024: { slidesPerView: 3 },
                                1440: { slidesPerView: 4 },
                            }}
                        >
                            {couponlistData.map((item: couponlistData, index: number) => {
                                let Icon = item.tagIcon
                                return (
                                    <SwiperSlide className="singleItem" key={index}>
                                        <div className="listingitem-container">
                                            <div className="singlelisting-item bg-light-primary border-0">
                                                <div className="listing-top-item">
                                                    <Link href="/single-listing-03" className="topLink">
                                                        <div className="position-absolute start-0 top-0 ms-3 mt-3 z-2">
                                                            <div className="d-flex align-items-center justify-content-start gap-2">
                                                                <span className="badge badge-xs text-uppercase listOpen">{item.validity}</span>
                                                            </div>
                                                        </div>
                                                        <Image src={item.image} width={0} height={0} sizes='100vh' style={{ width: '100%', height: '100%' }} className="img-fluid" alt="Listing Image" />
                                                    </Link>
                                                </div>
                                                <div className="listing-footer-item border-0">
                                                    <div className="d-flex align-items-center justify-content-between gap-2">
                                                        <div className="catdWraps">
                                                            <div className="flex-start">
                                                                <Link href="/single-listing-03" className="d-flex align-items-center justify-content-start gap-2">
                                                                    <span className="catTitle">{item.title}</span>
                                                                </Link>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div
                                                    style={{
                                                        position: 'relative',
                                                        height: '1px',
                                                        width: '100%',
                                                        borderTop: '3px dotted #ccc',
                                                        margin: '8px 0',
                                                        backgroundColor: 'transparent',
                                                    }}
                                                >
                                                    <div
                                                        style={{
                                                            content: '""',
                                                            position: 'absolute',
                                                            top: '50%',
                                                            left: '-10px',
                                                            transform: 'translateY(-50%)',
                                                            width: '20px',
                                                            height: '20px',
                                                            backgroundColor: 'white',
                                                            borderRadius: '50%',
                                                            zIndex: 2,
                                                            boxShadow: '0 0 0 2px white',
                                                        }}
                                                    ></div>

                                                    <div
                                                        style={{
                                                            content: '""',
                                                            position: 'absolute',
                                                            top: '50%',
                                                            right: '-10px',
                                                            transform: 'translateY(-50%)',
                                                            width: '20px',
                                                            height: '20px',
                                                            backgroundColor: 'white',
                                                            borderRadius: '50%',
                                                            zIndex: 2,
                                                            boxShadow: '0 0 0 2px white',
                                                        }}
                                                    ></div>
                                                </div>


                                                <div className="listing-footer-item border-0">
                                                    <div className="d-flex align-items-center justify-content-between gap-2">
                                                        <div className="catdWraps">
                                                            <div className="flex-start">
                                                                <Link href="/single-listing-03" className="d-flex align-items-center justify-content-start gap-2">
                                                                    <span className={item.tagIconStyle}><Icon className="" /></span>
                                                                    <span className="catTitle">{item.tag}</span>
                                                                </Link>
                                                            </div>
                                                        </div>
                                                        <div className="listing-shares">
                                                            <div className="listing-shares">
                                                                <button
                                                                    type="button"
                                                                    className="btn btn-primary fw-medium"
                                                                    onClick={() => openModal(item)}
                                                                >
                                                                    View Code
                                                                </button>
                                                            </div>
                                                        </div>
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
            {/* Modal */}
            <div className="modal fade" id="couponModal" tabIndex={-1} aria-labelledby="couponModalLabel" aria-hidden="true">
                <div className="modal-dialog modal-xl modal-dialog-centered">
                    <div className="modal-content rounded-3 overflow-hidden shadow border-0 bg-white">

                        {selectedCoupon && (
                            <div className="row g-0 position-relative">

                                {/* Left Side: Image with Padding */}
                                <div className="col-md-6 bg-white d-flex align-items-center justify-content-center p-4">
                                    <div className="w-100 border rounded p-3 bg-light d-flex align-items-center justify-content-center" style={{ height: '100%', maxHeight: '500px' }}>
                                        <Image
                                            src={selectedCoupon.image}
                                            alt="Coupon Image"
                                            width={500}
                                            height={500}
                                            className="img-fluid object-fit-contain"
                                            style={{ maxHeight: '100%', maxWidth: '100%' }}
                                        />
                                    </div>
                                </div>

                                {/* Vertical Dotted Divider */}
                                <div
                                    className="position-absolute d-none d-md-block"
                                    style={{
                                        left: '50%',
                                        top: '5%',
                                        bottom: '5%',
                                        width: '1px',
                                        background: 'repeating-linear-gradient(to bottom, #ccc, #ccc 4px, transparent 4px, transparent 8px)',
                                        zIndex: 1,
                                    }}
                                ></div>

                                {/* Right Side: Details */}
                                <div className="col-md-6 p-4 bg-white">
                                    <div className="modal-header border-0 pb-0">
                                        <h5 className="modal-title fw-bold" id="couponModalLabel">{selectedCoupon.title}</h5>
                                        <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                                    </div>

                                    <div className="modal-body p-0 mt-3">
                                        <p className="text-muted mb-2">{selectedCoupon.desc}</p>

                                        <div className="bg-light p-3 rounded d-flex justify-content-between align-items-center mb-3">
                                            <span className="fw-bold text-primary">{selectedCoupon.couponCode}</span>
                                            <button
                                                className="btn btn-sm btn-outline-primary"
                                                onClick={() => navigator.clipboard.writeText(selectedCoupon.couponCode)}
                                            >
                                                Copy Code
                                            </button>
                                        </div>

                                        <p className="text-muted mb-3"><strong>Valid Till:</strong> {selectedCoupon.validity}</p>

                                        {/* Email Input */}
                                        <div className="mb-3">
                                            <label htmlFor="email" className="form-label fw-semibold">Send Code to Email</label>
                                            <div className="d-flex">
                                                <input
                                                    type="email"
                                                    id="email"
                                                    placeholder="Enter your email"
                                                    className="form-control me-2"
                                                />
                                                <button type="button" className="btn btn-primary">Send</button>
                                            </div>
                                        </div>

                                        {/* Terms & Conditions */}
                                        <div className="mt-4">
                                            <h6 className="fw-bold mb-2">Terms & Conditions</h6>
                                            <ul className="text-muted small ps-3 mb-0">
                                                <li>Offer valid only once per user.</li>
                                                <li>Cannot be combined with other offers.</li>
                                                <li>Must be redeemed before expiry.</li>
                                                <li>Valid only on selected stores/products.</li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>




        </>
    )
}
