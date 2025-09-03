'use client'
import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

import AdminNavbar from "../components/navbar/admin-navbar";
import AdminSidebar from "../components/admin/admin-sidebar";

import { BsGeoAlt, BsPatchCheckFill, BsStar, BsSuitHeart, BsSuitHeartFill, BsTelephone } from "react-icons/bs";
import { GetfavouriteListByUserId, CreateFavourite } from "../services/admin-services";
import BackToTop from "../components/back-to-top";
import { useRouter } from "next/navigation";
import formatSlug from '@/lib/format-slug';
import { Tooltip } from "react-tooltip";

// ✅ Define API Interface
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

export default function GridLayoutThree() {
    const [loading, setLoading] = useState(true);
    const [userDetails, setUserDetails] = useState<any>(null);
    const [favouritesData, setFavouritesData] = useState<FavouriteBusiness[]>([]);
    const [favourites, setFavourites] = useState<string[]>([]);
    const router = useRouter();
    const getUrl = (name: string) => `/business-listing-details/${formatSlug(name)}`;

    // ✅ Load favourites on mount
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

    const isFavourite = (id: string) => favourites.includes(id);

    const handleRemoveFavourite = async (storeId: string) => {
        if (!userDetails) {
            router.push('/login');
            return;
        }

        try {
            const payload = {
                businessId: storeId,
                isFav: false, // always remove
            };

            await CreateFavourite(payload);

            // Remove from list
            setFavouritesData((prev) => prev.filter((fav) => fav.businessId !== storeId));
        } catch (error) {
            console.error("Error removing favourite:", error);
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
                        <AdminSidebar />
                        <div className="col-xl-10 col-lg-9 col-md-12 pt-lg-0 pt-5">
                            <div className="user-dashboard-box bg-light">
                                <div className="row align-items-center justify-content-center g-xl-4 g-3">
                                    {favouritesData.length > 0 ? (
                                        favouritesData.map((item: FavouriteBusiness, index: number) => (
                                            <div
                                                className="col-xl-4 col-lg-4 col-md-6 col-sm-12 col-12"
                                                key={index}
                                            >
                                                <div className="listingitem-container">
                                                    <div className="singlelisting-item">
                                                        {/* ✅ Top section */}
                                                        <div className="listing-top-item">
                                                            <Link href={getUrl(item.businessName)}
                                                                className="topLink"
                                                            >
                                                                {/* <div className="position-absolute start-0 top-0 ms-3 mt-3 z-2">
                                  <div className="d-flex align-items-center justify-content-start gap-2">
                                    <span className="badge badge-xs text-uppercase listOpen">
                                      Open
                                    </span>
                                    <span className="badge badge-xs badge-transparent">
                                      $$$
                                    </span>
                                    <span className="badge badge-xs badge-transparent align-self-center">
                                      <BsStar className="mb-0 me-1 align-self-center" />
                                      Featured
                                    </span>
                                  </div>
                                </div> */}
                                                                <Image
                                                                    src={item.businessLogoUrl}
                                                                    width={0}
                                                                    height={0}
                                                                    sizes="100vw"
                                                                    style={{
                                                                        width: "100%",
                                                                        height: "200px",
                                                                        objectFit: "cover",
                                                                    }}
                                                                    className="img-fluid"
                                                                    alt={item.businessName}
                                                                />
                                                            </Link>
                                                            <div className="position-absolute end-0 bottom-0 me-3 mb-3 z-2">
                                                                <button
                                                                    onClick={() => handleRemoveFavourite(item.businessId)}
                                                                    className="bookmarkList bg-transparent border-0"
                                                                    data-tooltip-id="favorite-tooltip"
                                                                    data-tooltip-content="Remove from favorite"
                                                                >
                                                                    <BsSuitHeartFill className="text-danger" />
                                                                </button>
                                                                <Tooltip
                                                                    id="favorite-tooltip"
                                                                    place="top"
                                                                    className="!bg-gray-900 !text-white px-3 py-2 rounded-md text-sm shadow-md"
                                                                />
                                                            </div>

                                                        </div>

                                                        {/* ✅ Middle section */}
                                                        <div className="listing-middle-item">
                                                            <div className="listing-details">
                                                                <h4 className="listingTitle">
                                                                    <Link href={getUrl(item.businessName)}
                                                                        className="titleLink"
                                                                    >
                                                                        {item.businessName}
                                                                        {/* <span className="verified">
                                      <BsPatchCheckFill className="bi bi-patch-check-fill m-0" />
                                    </span> */}
                                                                    </Link>
                                                                </h4>
                                                                <p>
                                                                    {item.businessAddress.address},{" "}
                                                                    {item.businessAddress.city}
                                                                </p>
                                                            </div>
                                                            <div className="listing-info-details">
                                                                <div className="d-flex align-items-center justify-content-start gap-4">
                                                                    <div className="list-calls">
                                                                        <BsTelephone className="mb-0 me-2" />
                                                                        {item.primaryContactNumber}
                                                                    </div>
                                                                    <div className="list-distance">
                                                                        <BsGeoAlt className="mb-0 me-2" />
                                                                        {item.businessAddress.city}
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>

                                                        {/* ✅ Footer */}
                                                        {/* <div className="listing-footer-item">
                              <div className="d-flex align-items-center justify-content-between gap-2">
                                <span className="catTitle">
                                  Website:{" "}
                                  <a
                                    href={item.businessWebsiteUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    {item.businessWebsiteUrl}
                                  </a>
                                </span>
                                <div className="listing-rates">
                                  <span className="ratingAvarage">
                                    {item.averageRatings.toFixed(1)}
                                  </span>
                                  <span className="overallrates">
                                    ({item.totalNoOfRatting} Reviews)
                                  </span>
                                </div>
                              </div>
                            </div> */}
                                                    </div>
                                                </div>
                                            </div>
                                        ))
                                    ) : (
                                        <p className="text-center mt-5">No favourites found.</p>
                                    )}
                                </div>
                                <div className="row align-items-start g-4">
                                    <div className="col-xl-12 col-lg-12 col-md-12">
                                        <p className="text-muted m-0">©Chugcart {new Date().getFullYear()} Design By Soluzione It Services</p>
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
