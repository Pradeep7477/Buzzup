'use client'
import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";

import NavbarLight from "../components/navbar/navbar-light";
import BackToTop from "../components/back-to-top";

import { BsGeoAlt, BsPatchCheckFill, BsTelephone } from "react-icons/bs";
import { FaStar, FaHeart, FaLocationDot } from "react-icons/fa6";
import { Tooltip } from "react-tooltip";

import { GetfavouriteListByUserId, CreateFavourite } from "../services/admin-services";
import formatSlug from "@/lib/format-slug";
import FooterTop from "../components/footer-top";
import Footer from "../components/footer-light";
import NavbarDark from "../components/navbar/navbar-dark";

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
    const [favouritesData, setFavouritesData] = useState<FavouriteBusiness[]>([]);
    const router = useRouter();
    const getUrl = (name: string) => `/business-listing-details/${formatSlug(name)}`;

    useEffect(() => {
        const storedDetails = localStorage.getItem("UserDetails");
        if (storedDetails) {
            const parsed = JSON.parse(storedDetails);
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

    const handleRemoveFavourite = async (storeId: string) => {
        if (!userDetails) {
            router.push("/login");
            return;
        }

        try {
            const payload = {
                businessId: storeId,
                isFav: false,
            };
            await CreateFavourite(payload);
            const updatedList = favouritesData.filter((fav) => fav.businessId !== storeId);
            setFavouritesData(updatedList);
            localStorage.setItem("Favourites", JSON.stringify(updatedList.map(f => f.businessId)));
            window.dispatchEvent(new StorageEvent("storage", {
                key: "Favourites",
                newValue: JSON.stringify(updatedList.map(f => f.businessId)),
            }));
        } catch (error) {
            console.error("Error removing favourite:", error);
        }
    };

    if (loading) {
        return <p className="text-center mt-5">Loading...</p>;
    }

    return (
        <>
            <NavbarDark />

            <section className="bg-light py-5">
                <div className="container">
                    {/* Header */}
                    <div className="row align-items-center justify-content-between mb-4">
                        <div className="col-md-6">
                            {/* <h6 className="fw-medium mb-0">
                                {favouritesData.length} Favourites Found
                            </h6> */}
                            <h6 className="fw-medium mb-0">
                                Your Favourites List
                            </h6>
                        </div>
                    </div>

                    <div className="row align-items-center justify-content-center g-3">
                        {favouritesData.length > 0 ? (
                            favouritesData.map((item: FavouriteBusiness, index: number) => (
                                <div
                                    className="col-xl-6 col-lg-12 col-md-12 col-sm-12"
                                    key={index}
                                >
                                    <div className="listingCard listLayouts card rounded-3 border-0">
                                        <div className="row align-items-center g-0">
                                            {/* Left Image */}
                                            <div className="col-md-4">
                                                <div className="listThumb overflow-hidden position-relative h-100">
                                                    <Link href={getUrl(item.businessName)} className="d-block"><Image src={item.businessLogoUrl} width={0} height={0} sizes='100vw' style={{ width: '100%', height: '100%' }} className="img-fluid list-thumb object-fit" alt="Listing Img" /></Link>
                                                    {/* <Link
                                                        href={getUrl(item.businessName)}
                                                        className="d-block h-100"
                                                    >
                                                        <Image
                                                            src={item.businessLogoUrl}
                                                            width={0}
                                                            height={0}
                                                            sizes="100vw"
                                                            style={{
                                                                width: "100%",
                                                                height: "100%",
                                                                objectFit: "cover",
                                                            }}
                                                            className="img-fluid"
                                                            alt={item.businessName}
                                                        />
                                                    </Link> */}
                                                </div>
                                            </div>

                                            {/* Right Content */}
                                            <div className="col-md-8">
                                                <div className="listCaption px-3 py-4">
                                                    <div className="d-flex align-items-start justify-content-between mb-3">
                                                        <h5 className="listItemtitle mb-0">
                                                            <Link href={getUrl(item.businessName)}>
                                                                {item.businessName}
                                                                <span className="verified ms-2">
                                                                    <BsPatchCheckFill className="m-0" />
                                                                </span>
                                                            </Link>
                                                        </h5>
                                                        <button
                                                            onClick={() =>
                                                                handleRemoveFavourite(item.businessId)
                                                            }
                                                            className="bookmarkList bg-transparent border-0"
                                                            data-tooltip-id="favorite-tooltip"
                                                            data-tooltip-content="Remove from favorite"
                                                        >
                                                            <FaHeart className="text-danger" />
                                                        </button>
                                                    </div>

                                                    <div className="d-flex align-items-center justify-content-start flex-wrap gap-3 mb-2">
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

                                                    <div className="list-features d-flex align-items-center flex-wrap gap-3 text-dark">
                                                        <div className="d-flex align-items-center fw-medium">
                                                            <BsTelephone className="me-2" />
                                                            {item.primaryContactNumber ? item.primaryContactNumber : 'Not Avilable'}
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
                            <p className="text-center mt-5">No favourites found.</p>
                        )}
                    </div>
                </div>
            </section>

            <FooterTop />
            <Footer />
            <BackToTop />

            {/* Tooltip */}
            <Tooltip
                id="favorite-tooltip"
                place="top"
                className="!bg-gray-900 !text-white px-3 py-2 rounded-md text-sm shadow-md"
            />
        </>
    );
}
