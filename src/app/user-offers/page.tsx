'use client';

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaTag, FaClock, FaStore, FaHeart } from "react-icons/fa";

import AdminNavbar from "../components/navbar/admin-navbar";
import AdminSidebar from "../components/admin/admin-sidebar";
import BackToTop from "../components/back-to-top";
import FooterTop from "../components/footer-top";
import Footer from "../components/footer-light";

import { getTrendingCoupons } from "../services/endUser-services";
import formatSlug from "@/lib/format-slug";

interface CouponType {
    id: string;
    businessId: string;
    businessName: string;
    code: string;
    discountType: string;
    discountValue: number;
    couponImage: string;
    maxDiscountAmount: number;
    minOrderAmount: number;
    validFrom: string;
    validUntil: string;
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

    const getUrl = (name?: string) =>
        `/business-listing-details/${formatSlug(name ?? '')}`;


    const latitude = "22.7196";
    const longitude = "75.8577";

    useEffect(() => {
        getTrendingCoupons(latitude, longitude)
            .then((res) => {
                setCoupons(res || []);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, []);

    const handleCopyCode = (code: string) => {
        navigator.clipboard.writeText(code);
        // alert("Coupon Code Copied!");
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
                                                            <div className="col-xl-4 col-lg-4 col-md-6" key={coupon.id}>
                                                                <div className="card rounded-3 shadow-sm h-100 coupon-card">

                                                                    {/* Image */}
                                                                    <div className="ratio ratio-16x9">
                                                                        {imageUrl ? (
                                                                            <Image
                                                                                src={imageUrl}
                                                                                width={500}
                                                                                height={300}
                                                                                alt={coupon.businessName + " Offer"}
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
                                                                            {coupon.code}
                                                                        </h5>

                                                                        {/* BUSINESS NAME */}
                                                                        <p className="text-muted small d-flex align-items-center mb-2">
                                                                            <FaStore className="me-2" />
                                                                            {coupon.businessName}
                                                                        </p>

                                                                        {/* DISCOUNT TEXT */}
                                                                        <p className="fw-bold text-success fs-5 mb-2">
                                                                            {getDiscountText(coupon.discountType, coupon.discountValue)}
                                                                        </p>

                                                                        {/* EXPIRY DATE */}
                                                                        <p className="text-muted small d-flex align-items-center mb-3">
                                                                            <FaClock className="me-2" />
                                                                            Expires on: {formatDate(coupon.validUntil)}
                                                                        </p>

                                                                        {/* Minimum Order */}
                                                                        <p className="small text-muted mb-3">
                                                                            Min Order: ₹{coupon.minOrderAmount}
                                                                        </p>

                                                                        {/* Buttons */}
                                                                        <div className="d-flex gap-2">
                                                                            <button
                                                                                className="btn btn-dark w-100"
                                                                                onClick={() => handleCopyCode(coupon.code)}
                                                                            >
                                                                                Copy Code
                                                                            </button>

                                                                            <Link
                                                                                href={getUrl(coupon.businessName)}
                                                                                className="btn btn-primary w-100"
                                                                            >
                                                                                View Offer
                                                                            </Link>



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
