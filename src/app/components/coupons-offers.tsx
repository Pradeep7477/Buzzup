'use client'
import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { BsTag, BsPatchCheckFill, BsTelephone, BsGeoAlt } from 'react-icons/bs'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay } from 'swiper/modules'
import 'swiper/css'

interface Coupon {
  couponId: string;
  couponImageUrl: string;
  validTill: string;
  couponTitle: string | null;
  couponDescription: string | null;
  couponCode: string;
  businessName: string;
  discountPercentage: number | null;
  maxDiscountAmount: number;
  minOrderAmount: number;
}

export default function Couponsoffers({ coupons }: { coupons: Coupon[] }) {
    const [selectedCoupon, setSelectedCoupon] = useState<Coupon | null>(null)

    useEffect(() => {
        // Initialize Bootstrap tooltips
        const tooltipTriggerList = Array.from(document.querySelectorAll('[data-bs-toggle="tooltip"]'))
        tooltipTriggerList.forEach((tooltipTriggerEl) => {
            new (window as any).bootstrap.Tooltip(tooltipTriggerEl)
        })
    }, [])

    const openModal = (coupon: Coupon) => {
        setSelectedCoupon(coupon)
        const modal = new (window as any).bootstrap.Modal(document.getElementById('couponModal'))
        modal.show()
    }

    // Format date to readable format
    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'short', 
            day: 'numeric' 
        });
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
                            {coupons.length === 0 ? (
                                <SwiperSlide>
                                    <div className="text-center py-5">
                                        <p>No coupons available at the moment</p>
                                    </div>
                                </SwiperSlide>
                            ) : (
                                coupons.map((coupon) => (
                                    <SwiperSlide className="singleItem" key={coupon.couponId}>
                                        <div className="listingitem-container">
                                            <div className="singlelisting-item bg-light-primary border-0">
                                                <div className="listing-top-item">
                                                    <div className="topLink">
                                                        <div className="position-absolute start-0 top-0 ms-3 mt-3 z-2">
                                                            <div className="d-flex align-items-center justify-content-start gap-2">
                                                                <span className="badge badge-xs text-uppercase listOpen">
                                                                    Valid till: {formatDate(coupon.validTill)}
                                                                </span>
                                                            </div>
                                                        </div>
                                                        
                                                        {coupon.couponImageUrl ? (
                                                            <div style={{ position: 'relative', width: '100%', height: '200px' }}>
                                                                <Image 
                                                                    src={coupon.couponImageUrl} 
                                                                    alt={coupon.couponTitle || coupon.businessName}
                                                                    fill
                                                                    className="img-fluid"
                                                                    style={{ objectFit: 'cover' }}
                                                                />
                                                            </div>
                                                        ) : (
                                                            <div className="bg-light d-flex align-items-center justify-content-center" 
                                                                style={{ height: '200px' }}>
                                                                <div className="text-center p-3">
                                                                    <BsTag className="text-primary" size={48} />
                                                                    <p className="mt-2">{coupon.businessName}</p>
                                                                </div>
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                                
                                                <div className="listing-footer-item border-0">
                                                    <div className="d-flex align-items-center justify-content-between gap-2">
                                                        <div className="catdWraps">
                                                            <div className="flex-start">
                                                                <div className="d-flex align-items-center justify-content-start gap-2">
                                                                    <span className="text-primary">
                                                                        <BsTag />
                                                                    </span>
                                                                    <span className="catTitle">
                                                                        {coupon.businessName}
                                                                    </span>
                                                                </div>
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
                                                                <div className="d-flex align-items-center justify-content-start gap-2">
                                                                    <span className="text-muted">
                                                                        Code: {coupon.couponCode}
                                                                    </span>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="listing-shares">
                                                            <div className="listing-shares">
                                                                <button
                                                                    type="button"
                                                                    className="btn btn-primary fw-medium"
                                                                    onClick={() => openModal(coupon)}
                                                                >
                                                                    View Details
                                                                </button>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </SwiperSlide>
                                ))
                            )}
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
                                {/* Left Side: Image */}
                                <div className="col-md-6 bg-white d-flex align-items-center justify-content-center p-4">
                                    {selectedCoupon.couponImageUrl ? (
                                        <div className="w-100 border rounded p-3 bg-light d-flex align-items-center justify-content-center" 
                                            style={{ height: '100%', maxHeight: '500px' }}>
                                            <Image
                                                src={selectedCoupon.couponImageUrl}
                                                alt={selectedCoupon.couponTitle || selectedCoupon.businessName}
                                                width={500}
                                                height={500}
                                                className="img-fluid object-fit-contain"
                                                style={{ maxHeight: '100%', maxWidth: '100%' }}
                                            />
                                        </div>
                                    ) : (
                                        <div className="w-100 border rounded p-5 bg-light d-flex flex-column align-items-center justify-content-center text-center" 
                                            style={{ height: '100%', maxHeight: '500px' }}>
                                            <BsTag className="text-primary" size={64} />
                                            <h4 className="mt-3">{selectedCoupon.businessName}</h4>
                                            <p className="text-muted">Coupon Offer</p>
                                        </div>
                                    )}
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
                                        <h5 className="modal-title fw-bold" id="couponModalLabel">
                                            {selectedCoupon.couponTitle || selectedCoupon.businessName}
                                        </h5>
                                        <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                                    </div>

                                    <div className="modal-body p-0 mt-3">
                                        <p className="text-muted mb-2">
                                            {selectedCoupon.couponDescription || `Special offer from ${selectedCoupon.businessName}`}
                                        </p>

                                        <div className="bg-light p-3 rounded d-flex justify-content-between align-items-center mb-3">
                                            <span className="fw-bold text-primary">{selectedCoupon.couponCode}</span>
                                            <button
                                                className="btn btn-sm btn-outline-primary"
                                                onClick={() => {
                                                    navigator.clipboard.writeText(selectedCoupon.couponCode);
                                                    const tooltip = new (window as any).bootstrap.Tooltip(
                                                        document.getElementById('copyButton'),
                                                        { trigger: 'manual', title: 'Copied!' }
                                                    );
                                                    tooltip.show();
                                                    setTimeout(() => tooltip.hide(), 1500);
                                                }}
                                                id="copyButton"
                                            >
                                                Copy Code
                                            </button>
                                        </div>

                                        <div className="mb-4">
                                            <p className="mb-1"><strong>Discount:</strong> {selectedCoupon.discountPercentage ? 
                                                `${selectedCoupon.discountPercentage}% off` : 
                                                `Up to $${selectedCoupon.maxDiscountAmount} off`}
                                            </p>
                                            <p className="mb-1"><strong>Minimum Order:</strong> ${selectedCoupon.minOrderAmount}</p>
                                            <p className="mb-1"><strong>Valid Till:</strong> {formatDate(selectedCoupon.validTill)}</p>
                                        </div>

                                        {/* Terms & Conditions */}
                                        <div className="mt-4">
                                            <h6 className="fw-bold mb-2">Terms & Conditions</h6>
                                            <ul className="text-muted small ps-3 mb-0">
                                                <li>Offer valid only once per user</li>
                                                <li>Cannot be combined with other offers</li>
                                                <li>Must be redeemed before expiry</li>
                                                <li>Valid only at participating locations</li>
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