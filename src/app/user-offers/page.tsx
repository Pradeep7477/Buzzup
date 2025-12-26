'use client';

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaTag, FaClock, FaStore, FaHeart, FaGift, FaCheckCircle } from "react-icons/fa";

import AdminNavbar from "../components/navbar/admin-navbar";
import AdminSidebar from "../components/admin/admin-sidebar";
import BackToTop from "../components/back-to-top";
import FooterTop from "../components/footer-top";
import Footer from "../components/footer-light";

import { GetClaimedCoupon, RedeemedCoupon} from "../services/admin-services";
import formatSlug from "@/lib/format-slug";
// import { RedeemedCoupon,  } from "../services/endUser-services";
import SweetAlertService from "../services/SweetAlertService";

interface CouponType {
    couponId: string;
    title: string;
    description: string;
    couponImage: string;
    discountType: string | null;
    discountValue: number;
    maxDiscountAmount: number;
    minOrderAmount: number;
    endDate: string;
    isAlreadyClaimed: boolean;
    isRedeemed: boolean;
}




const formatDate = (dateString: string) => {
    if (!dateString) return "No Expiry";
    const d = new Date(dateString);
    if (isNaN(d.getTime())) return "No Expiry";
    return d.toISOString().split("T")[0];
};


export default function UserOffers() {
    const [coupons, setCoupons] = useState<CouponType[]>([]);
    const [loading, setLoading] = useState(true);
    const [redeemingId, setRedeemingId] = useState<string | null>(null);


    const getUrl = (name?: string) =>
        `/business-listing-details/${formatSlug(name ?? '')}`;


    // const latitude = "22.7196";
    // const longitude = "75.8577";

    useEffect(() => {
        GetClaimedCoupon()
            .then((res: any) => {
                setCoupons(Array.isArray(res?.data) ? res.data : []);
            })
            .catch((err: any) => {
                console.error("Failed to fetch coupons", err);
                setCoupons([]);
            })
            .finally(() => {
                setLoading(false);
            });
    }, []);



    const handleCopyCode = (code: string) => {
        navigator.clipboard.writeText(code);
        // alert("Coupon Code Copied!");
    };
  const handleRedeemCoupon = async (couponId: string) => {
    try {
        setRedeemingId(couponId);

        const res = await RedeemedCoupon(couponId);

        // 🔴 IMPORTANT CHECK
        if (!res?.isSuccessful) {
            SweetAlertService.error(
                res?.messageDetail?.message || "Coupon already claimed"
            );
            return;
        }

        // ✅ Success only when API says success
        SweetAlertService.success({
            message: res.messageDetail.message || "Coupon redeemed successfully!",
        });

        // Update UI instantly
        setCoupons((prev) =>
            prev.map((c) =>
                c.couponId === couponId
                    ? { ...c, isRedeemed: true }
                    : c
            )
        );

    } catch (error: any) {
        console.error(error);
        SweetAlertService.error(
            error?.response?.data?.message || "Failed to redeem coupon"
        );
    } finally {
        setRedeemingId(null);
    }
};




    const getDiscountText = (discountType: string, discountValue: number) => {
        if (discountType === "fixed") return `₹${discountValue} OFF`;
        if (discountType === "percentage") return `${discountValue}% OFF`;
        return "Discount Available";
    };

    return (
        <>
            <AdminNavbar />

            <section className="p-0">
                <div className="container-fluid p-0">
                    <div className="row user-dashboard g-0">
                        <AdminSidebar />

                        {/* Main Content */}
                        <div className="col-xl-10 col-lg-9 col-md-12 pt-lg-0 ">
                            <div className="user-dashboard-box bg-light">

                                {/* Header */}
                                {/* <div className="dashHeader p-xl-5 p-4 d-flex justify-content-between align-items-center">
                                    <h3 className="fw-medium mb-0">🔥 Trending Coupons Near You</h3>
                                </div> */}

                                {/* Content Box */}
                                <div className="dashCaption p-xl-5 p-3 p-md-4">

                                    <div className="card rounded-3 shadow-sm">
                                        <div className="card-header px-4 py-3">
                                            <h4 className="m-0">Top Deals For You</h4>
                                        </div>

                                        <div className="card-body p-4">
                                            {loading ? (
                                                <p className="text-center mb-0">Loading coupons...</p>
                                            ) : coupons.length === 0 ? (
                                                <p className="text-center mb-0">No coupons available.</p>
                                            ) : (
                                                <div className="row g-4">
                                                    {coupons.map((coupon) => {
                                                        const imageUrl = coupon.couponImage || null;

                                                        return (
                                                            <div className="col-xl-4 col-lg-4 col-md-6" key={coupon.couponId}>
                                                                <div className="card rounded-3 shadow-sm h-100 coupon-card">

                                                                    {/* Image */}
                                                                    <div className="ratio ratio-16x9">
                                                                        {imageUrl ? (
                                                                            <Image
                                                                                src={imageUrl}
                                                                                width={500}
                                                                                height={300}
                                                                                alt={coupon.title + " Offer"}
                                                                                className="w-100 h-100 object-fit-cover rounded-top"
                                                                            />
                                                                        ) : (
                                                                            <div className="bg-light d-flex align-items-center justify-content-center rounded-top">
                                                                                <p className="text-muted">No Image</p>
                                                                            </div>
                                                                        )}
                                                                    </div>

                                                                    <div className="card-body p-3">

                                                                        {/* TITLE */}
                                                                        <h5 className="fw-bold mb-1 d-flex align-items-center">
                                                                            <FaTag className="me-2 text-danger" />
                                                                            {coupon.title}
                                                                        </h5>

                                                                        {/* BUSINESS NAME */}
                                                                        <p className="text-muted small d-flex align-items-center mb-2">
                                                                            <FaStore className="me-2" />
                                                                            {coupon.description}
                                                                        </p>

                                                                        {/* DISCOUNT TEXT */}
                                                                        {/* <p className="fw-bold text-success fs-5 mb-2">
                                                                            {getDiscountText(coupon.discountType, coupon.discountValue)}
                                                                        </p> */}

                                                                        {/* EXPIRY DATE */}
                                                                        <p className="text-muted small d-flex align-items-center mb-3">
                                                                            <FaClock className="me-2" />
                                                                            Expires on: {formatDate(coupon.endDate)}
                                                                        </p>

                                                                        {/* Minimum Order */}
                                                                        <p className="small text-muted mb-3">
                                                                            Min Order: ₹{coupon.minOrderAmount}
                                                                        </p>

                                                                        {/* Buttons */}
                                                                        {/* ACTION BUTTON */}
                                                                        <div className="mt-3">
                                                                            {coupon.isRedeemed ? (
                                                                                <button
                                                                                    className="btn btn-success w-100 d-flex align-items-center justify-content-center gap-2"
                                                                                    disabled
                                                                                >
                                                                                    <FaCheckCircle />
                                                                                    Redeemed
                                                                                </button>
                                                                            ) : (
                                                                                <button
                                                                                    className="btn btn-gradient w-100 d-flex align-items-center justify-content-center gap-2"
                                                                                    onClick={() => handleRedeemCoupon(coupon.couponId)}
                                                                                >
                                                                                    <FaGift />
                                                                                    Redeem Coupon
                                                                                </button>
                                                                            )}
                                                                        </div>


                                                                    </div>
                                                                </div>
                                                            </div>
                                                        );
                                                    })}
                                                </div>

                                            )}
                                        </div>
                                    </div>

                                    {/* Footer */}
                                    <div className="row align-items-start g-4 mt-4">
                                        <div className="col-12">
                                            <p className="text-muted m-0">
                                                © {new Date().getFullYear()} BuzzUpp. Develop with{" "}
                                                <FaHeart className="ms-1 text-danger" /> By{" "}
                                                <Link href="https://www.solzit.com/" target="_blank">Soluzione Services</Link>
                                            </p>
                                        </div>
                                    </div>

                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </section>


            <BackToTop />
        </>
    );
}
