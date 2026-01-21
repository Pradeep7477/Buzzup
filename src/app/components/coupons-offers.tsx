'use client'
import React, { useEffect, useState, useCallback } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { BsTag, BsPatchCheckFill, BsTelephone, BsGeoAlt } from 'react-icons/bs'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay } from 'swiper/modules'
import 'swiper/css'
import { useRouter } from 'next/navigation'
import { ClaimCouponByUser } from '../services/admin-services'

interface Coupon {
    couponId: string;
    title: string;
    description: string;
    couponImage: string;
    maxDiscountAmount: number;
    minOrderAmount: number;
    isPrivate: boolean,
    discountType: null,
    discountValue: number;
    endDate: string;
    isAlreadyClaimed: boolean,
    isRedeemed: boolean
}

interface ApiResponse {
    data: any;
    isSuccessful: boolean;
    messageDetail: {
        message_code: string;
        message_shortcode: string;
        message_type: string;
        message: string;
    }
}

export default function Couponsoffers({ coupons }: { coupons: Coupon[] }) {
    const [selectedCoupon, setSelectedCoupon] = useState<Coupon | null>(null);
    const [userDetails, setUserDetails] = useState<any>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);
    const router = useRouter();

    const RESTRICTED_ROLE_IDS = [
        "6890735b300a1e50ba68cb5b",
        "68907343300a1e50ba68cb59"
    ];

    const cleanupModal = useCallback(() => {
        const modalElement = document.getElementById('couponModal');
        if (modalElement) {
            const modal = (window as any).bootstrap?.Modal?.getInstance(modalElement);
            if (modal) {
                modal.hide();
            }
            
            const backdrop = document.querySelector('.modal-backdrop');
            if (backdrop) {
                backdrop.remove();
            }
            
            document.body.classList.remove('modal-open');
            document.body.style.overflow = '';
            document.body.style.paddingRight = '';
        }
    }, []);

    useEffect(() => {
        const tooltipTriggerList = Array.from(document.querySelectorAll('[data-bs-toggle="tooltip"]'))
        tooltipTriggerList.forEach((tooltipTriggerEl) => {
            new (window as any).bootstrap.Tooltip(tooltipTriggerEl)
        })
    }, [])

    useEffect(() => {
        const storedDetails = localStorage.getItem('UserDetails');
        if (storedDetails) {
            try {
                const Userdetails = JSON.parse(storedDetails);
                console.log('User Details parsed =>', Userdetails);
                setUserDetails(Userdetails);
            } catch (error) {
                console.error('Error parsing UserDetails:', error);
                setUserDetails(null);
            }
        }
    }, []);

    const hasRestrictedRole = useCallback(() => {
        if (!userDetails) return false;

        if (userDetails.roleId && RESTRICTED_ROLE_IDS.includes(userDetails.roleId)) {
            return true;
        }

        if (userDetails.roleName && (userDetails.roleName === "BusinessOwner" || userDetails.roleName === "Admin")) {
            return true;
        }

        return false;
    }, [userDetails]);

    const openModal = (coupon: Coupon) => {
        setSelectedCoupon(coupon);
        setError(null);
        setSuccess(null);
        
        // Use setTimeout to ensure DOM is updated
        setTimeout(() => {
            const modalElement = document.getElementById('couponModal');
            if (modalElement) {
                const modal = new (window as any).bootstrap.Modal(modalElement);
                modal.show();
            }
        }, 50);
    };

    const handleClaimCoupon = async () => {
        if (!userDetails) {
            cleanupModal();
            setTimeout(() => {
                router.push('/login');
            }, 100);
            return;
        }

        if (!selectedCoupon) return;

        if (hasRestrictedRole()) {
            setError('This feature is not available for your user role.');
            setTimeout(() => setError(null), 3000);
            return;
        }

        setLoading(true);
        setError(null);
        setSuccess(null);

        try {
            const payload = { couponId: selectedCoupon.couponId };
            const data = await ClaimCouponByUser(payload);

            if (data.isSuccessful) {
                setSuccess('Coupon claimed successfully!');
                setSelectedCoupon({
                    ...selectedCoupon,
                    isAlreadyClaimed: true
                });
                setTimeout(() => setSuccess(null), 3000);
            } else {
                const errorMessage = data.messageDetail?.message || 'Failed to claim coupon';

                const isAlreadyClaimedError =
                    data.messageDetail?.message_code === '9100' ||
                    data.messageDetail?.message_shortcode === 'COUPON_ALREADY_CLAIMED' ||
                    errorMessage.toLowerCase().includes('already claimed');

                if (isAlreadyClaimedError) {
                    setSelectedCoupon({
                        ...selectedCoupon,
                        isAlreadyClaimed: true
                    });
                    setError('This coupon has already been claimed.');
                    setTimeout(() => setError(null), 3000);
                } else {
                    setError(errorMessage);
                    setTimeout(() => setError(null), 5000);
                }
            }
        } catch (err: any) {
            const errorMessage = err.message || 'Failed to claim coupon. Please try again.';
            setError(errorMessage);
            setTimeout(() => setError(null), 5000);
            console.error('Error claiming coupon:', err);
        } finally {
            setLoading(false);
        }
    };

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
                            autoplay={{ delay: 2000, disableOnInteraction: false }}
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
                                                                    Valid till: {formatDate(coupon.endDate)}
                                                                </span>
                                                            </div>
                                                        </div>

                                                        {coupon.couponImage ? (
                                                            <div style={{ position: 'relative', width: '100%', height: '200px' }}>
                                                                <Image
                                                                    src={coupon.couponImage}
                                                                    alt={coupon.title}
                                                                    fill
                                                                    style={{ objectFit: 'cover' }}
                                                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                                                />
                                                            </div>
                                                        ) : (
                                                            <div className="bg-light d-flex align-items-center justify-content-center"
                                                                style={{ height: '200px' }}>
                                                                <div className="text-center p-3">
                                                                    <BsTag className="text-primary" size={48} />
                                                                    <p className="mt-2 ">{coupon.title}</p>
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
                                                                    <span className="catTitle couponTitle">
                                                                        {coupon.title}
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
                                                                </div>
                                                            </div>
                                                        </div>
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
                                <div className="col-md-6 bg-white d-flex align-items-center justify-content-center p-4">
                                    {selectedCoupon.couponImage ? (
                                        <div className="w-100 border rounded p-3 bg-light d-flex align-items-center justify-content-center"
                                            style={{ height: '100%', maxHeight: '500px' }}>
                                            <Image
                                                src={selectedCoupon.couponImage}
                                                alt={selectedCoupon.title}
                                                width={500}
                                                height={500}
                                                className="img-fluid object-fit-contain"
                                                style={{ maxHeight: '100%', maxWidth: '100%' }}
                                                sizes="(max-width: 768px) 100vw, 50vw"
                                            />
                                        </div>
                                    ) : (
                                        <div className="w-100 border rounded p-5 bg-light d-flex flex-column align-items-center justify-content-center text-center"
                                            style={{ height: '100%', maxHeight: '500px' }}>
                                            <BsTag className="text-primary" size={64} />
                                            <h4 className="mt-3">{selectedCoupon.title}</h4>
                                            <p className="text-muted">Coupon Offer</p>
                                        </div>
                                    )}
                                </div>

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

                                <div className="col-md-6 p-4 bg-white">
                                    <div className="modal-header border-0 pb-0">
                                        <h5 className="modal-title fw-bold" id="couponModalLabel">
                                            {selectedCoupon.title}
                                        </h5>
                                        <button 
                                            type="button" 
                                            className="btn-close" 
                                            data-bs-dismiss="modal" 
                                            aria-label="Close"
                                            onClick={() => cleanupModal()}
                                        ></button>
                                    </div>

                                    <div className="modal-body p-0 mt-3">
                                        <p className="text-muted mb-2">
                                            {selectedCoupon.description}
                                        </p>

                                        <div className="mb-4">
                                            <p className="mb-1"><strong>Minimum Order:</strong> ₹{selectedCoupon.minOrderAmount}</p>
                                            <p className="mb-1"><strong>Valid Till:</strong> {formatDate(selectedCoupon.endDate)}</p>
                                        </div>

                                        {error && (
                                            <div className="alert alert-danger mb-3">
                                                {error}
                                            </div>
                                        )}

                                        {success && (
                                            <div className="alert alert-success mb-3">
                                                {success}
                                            </div>
                                        )}

                                        <div className="mt-4 mb-4">
                                            <h6 className="fw-bold mb-2">Terms & Conditions</h6>
                                            <ul className="text-muted small ps-3 mb-0">
                                                <li>Offer valid only once per user</li>
                                                <li>Cannot be combined with other offers</li>
                                                <li>Must be redeemed before expiry</li>
                                                <li>Valid only at participating locations</li>
                                            </ul>
                                        </div>

                                        <div className="d-flex justify-content-between mt-4">
                                            <button
                                                type="button"
                                                className="btn btn-outline-secondary"
                                                data-bs-dismiss="modal"
                                                onClick={() => cleanupModal()}
                                            >
                                                Close
                                            </button>

                                            {!selectedCoupon.isAlreadyClaimed &&
                                                !selectedCoupon.isRedeemed &&
                                                !hasRestrictedRole() && (
                                                    <button
                                                        type="button"
                                                        className="btn btn-primary fw-medium"
                                                        onClick={handleClaimCoupon}
                                                        disabled={loading}
                                                    >
                                                        {loading ? (
                                                            <>
                                                                <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                                                                Claiming...
                                                            </>
                                                        ) : (
                                                            'Claim Coupon'
                                                        )}
                                                    </button>
                                                )}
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