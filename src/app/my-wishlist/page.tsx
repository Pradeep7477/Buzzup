'use client'
import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";

import AdminNavbar from "../components/navbar/admin-navbar";
import AdminSidebar from "../components/admin/admin-sidebar";
import FooterTop from "../components/footer-top";
import Footer from "../components/footer-light";
import BackToTop from "../components/back-to-top";

import { BsGeoAlt, BsPatchCheckFill, BsTelephone } from "react-icons/bs";
import { FaStar, FaHeart, FaLocationDot } from "react-icons/fa6";
import { Tooltip } from "react-tooltip";

import {
    GetfavouriteListByUserId,
    CreateFavourite
} from "../services/admin-services";

import formatSlug from "@/lib/format-slug";

interface FavouriteBusiness {
    id: string;
    businessId: string;
    businessName: string;
    businessLogoUrl: string;
    primaryContactNumber: string;
    businessWebsiteUrl: string;
    averageRatings: number;
    totalNoOfRatting: number;
    businessAddress: {
        address: string;
        city: string;
        stateId: string;
        countryId: string;
        zipcode: string;
        longitude: number;
        latitude: number;
    };
    userId: string;
}

export default function WishlistPage() {
    const [loading, setLoading] = useState(true);
    const [userDetails, setUserDetails] = useState<any>(null);
    const [favouritesData, setFavouritesData] =
        useState<FavouriteBusiness[]>([]);
    const router = useRouter();

    const getUrl = (name: string) =>
        `/business-listing-details/${formatSlug(name)}`;

    // Fetch user + favourite list --------------------
    useEffect(() => {
        const stored = localStorage.getItem("UserDetails");
        if (stored) {
            const parsed = JSON.parse(stored);
            setUserDetails(parsed);

            GetfavouriteListByUserId()
                .then((res) => {
                    setFavouritesData(res?.data || []);
                    setLoading(false);
                })
                .catch(() => setLoading(false));
        } else {
            setLoading(false);
        }
    }, []);

    // Remove favourite ------------------------------
    const handleRemoveFavourite = async (storeId: string) => {
        if (!userDetails) {
            router.push("/login");
            return;
        }

        try {
            await CreateFavourite({
                businessId: storeId,
                isFav: false,
            });

            const updated = favouritesData.filter(
                (fav) => fav.businessId !== storeId
            );

            setFavouritesData(updated);
            localStorage.setItem(
                "Favourites",
                JSON.stringify(updated.map((f) => f.businessId))
            );

            // Notify other tabs
            window.dispatchEvent(
                new StorageEvent("storage", {
                    key: "Favourites",
                    newValue: JSON.stringify(updated.map((f) => f.businessId)),
                })
            );
        } catch (err) {
            console.error("Error removing favourite:", err);
        }
    };

    if (loading) {
        return <p className="text-center mt-5">Loading...</p>;
    }

    return (
        <>
            <AdminNavbar />

            <section className="p-0">
                <div className="container-fluid p-0">
                    <div className="row user-dashboard g-0">

                        {/* Sidebar */}
                        <AdminSidebar />

                        <div className="col-xl-10 col-lg-9 col-md-12 pt-lg-0 ">
                            <div className="user-dashboard-box bg-light">

                                {/* <div className="dashHeader p-xl-5 p-4 pb-xl-0 pb-0 py-lg-0 py-5">
                                    <h2 className="fw-medium mb-0">All Reviews</h2>
                                </div> */}

                                <div className="dashCaption p-xl-5 p-3 p-md-4">

                                    <div className="row align-items-start g-4 mb-lg-5 mb-4 ">
                                        <div className="col-xl-12 col-lg-12 col-md-12">
                                            <div className="card rounded-3 shadow-sm">
                                                <div className="card-header px-4 py-3 d-flex justify-content-between align-items-center">
                                                    <h4 className="m-0">My Wishlist </h4>
                                                </div>

                                                <div className="card-body p-0">

                                                    {/* Favourites Cards */}
                                                    <div className="row align-items-start g-3 mt-3">
                                                        {favouritesData.length > 0 ? (
                                                            favouritesData.map((item, index) => (
                                                                <div
                                                                    className="col-xl-6 col-lg-12 col-md-12"
                                                                    key={index}
                                                                >
                                                                    <div className="listingCard listLayouts card rounded-3 border-0">
                                                                        <div className="row g-0 align-items-center">

                                                                            {/* Image */}
                                                                            <div className="col-md-4">
                                                                                <div className="listThumb h-100 overflow-hidden">
                                                                                    <Link href={getUrl(item.businessName)}>
                                                                                        <Image
                                                                                            src={item.businessLogoUrl}
                                                                                            width={300}
                                                                                            height={200}
                                                                                            className="img-fluid w-100 h-100 object-fit-cover"
                                                                                            alt={item.businessName}
                                                                                        />
                                                                                    </Link>
                                                                                </div>
                                                                            </div>

                                                                            {/* Details */}
                                                                            <div className="col-md-8">
                                                                                <div className="listCaption px-3 py-4">

                                                                                    <div className="d-flex align-items-start justify-content-between mb-3">
                                                                                        <h5 className="listItemtitle mb-0">
                                                                                            <Link href={getUrl(item.businessName)}>
                                                                                                {item.businessName}
                                                                                                <span className="verified ms-2">
                                                                                                    <BsPatchCheckFill />
                                                                                                </span>
                                                                                            </Link>
                                                                                        </h5>

                                                                                        <button
                                                                                            className="bookmarkList bg-transparent border-0"
                                                                                            onClick={() =>
                                                                                                handleRemoveFavourite(
                                                                                                    item.businessId
                                                                                                )
                                                                                            }
                                                                                            data-tooltip-id="favorite-tooltip"
                                                                                            data-tooltip-content="Remove from favorite"
                                                                                        >
                                                                                            <FaHeart className="text-danger" />
                                                                                        </button>
                                                                                    </div>

                                                                                    {/* Location + Rating */}
                                                                                    <div className="d-flex align-items-center flex-wrap gap-3 mb-2">
                                                                                        <div className="list-location text-muted">
                                                                                            <FaLocationDot className="me-2" />
                                                                                            {item.businessAddress.city}
                                                                                        </div>

                                                                                        <div className="d-flex align-items-center">
                                                                                            <FaStar className="text-warning" />
                                                                                            <span className="mx-1 fw-bold">
                                                                                                {item.averageRatings.toFixed(1)}
                                                                                            </span>
                                                                                            <span className="text-muted">
                                                                                                ({item.totalNoOfRatting} Reviews)
                                                                                            </span>
                                                                                        </div>
                                                                                    </div>

                                                                                    {/* Phone + Address */}
                                                                                    <div className="list-features d-flex flex-wrap gap-3">
                                                                                        <div className="d-flex align-items-center fw-medium">
                                                                                            <BsTelephone className="me-2" />
                                                                                            {item.primaryContactNumber ||
                                                                                                "Not Available"}
                                                                                        </div>

                                                                                        <div className="d-flex align-items-center fw-medium">
                                                                                            <BsGeoAlt className="me-2" />
                                                                                            {item.businessAddress.address},{" "}
                                                                                            {item.businessAddress.city}
                                                                                        </div>
                                                                                    </div>
                                                                                </div>
                                                                            </div>

                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            ))
                                                        ) : (
                                                            <p className="text-center mt-5">
                                                                No favourites found.
                                                            </p>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <FooterTop />
            <Footer />
            <BackToTop />

            <Tooltip
                id="favorite-tooltip"
                place="top"
                className="!bg-gray-900 !text-white px-3 py-2 rounded-md text-sm shadow-md"
            />
        </>
    );
}
