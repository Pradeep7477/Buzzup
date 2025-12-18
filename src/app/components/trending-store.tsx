
'use client';
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { BsBarChart, BsEyeFill, BsGeoAlt, BsPatchCheckFill, BsShareFill, BsStar, BsStarFill, BsSuitHeart, BsSuitHeartFill, BsTelephone } from 'react-icons/bs';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import { BiGitCompare } from 'react-icons/bi';
import { Tooltip } from 'react-tooltip';
import 'react-tooltip/dist/react-tooltip.css';
import formatSlug from '@/lib/format-slug';
import { useRouter } from 'next/navigation';
// import { GetfavouriteListByUserId, CreateFavourite } from '../services/endUser-services';
import { GetfavouriteListByUserId, CreateFavourite } from '../services/admin-services';
import SweetAlertService from '../services/SweetAlertService';

interface Business {
    id: string;
    name: string;
    description?: string;
    logoImageUrl?: string;
    phoneNumber?: string | null;
    averageRattings: number;
    noOfUsers: number;
    address: {
        address: string;
        city: string;
        stateId: string;
    };
    businessTypeName: string;
}


const SkeletonBlock = ({ className = '' }: { className?: string }) => (
    <div className={`skeleton-shimmer ${className}`} />
);

const SkeletonCard = () => {
    return (
        <div className="singlelisting-item bg-light-primary border-0 rounded-md overflow-hidden" style={{ height: '100%' }}>
            <div className="listing-top-item">


                <div className="listing-middle-item px-3 py-4 !h-auto flex" style={{ flexGrow: 1 }}>
                    <div className="d-flex align-items-start gap-3 w-full">

                        <div className="listing-details w-100 mt-2">
                            <div className="flex items-center gap-2 mb-1">
                                <SkeletonBlock className="w-3/5 h-50 rounded" />

                                {/* <SkeletonBlock className="w-10 mt-1 h-10 rounded-full" /> */}

                            </div>

                            <div className="mb-2 h-[2.5rem] overflow-hidden">
                                <SkeletonBlock className="h-3 w-full mb-1 rounded" />
                                <SkeletonBlock className="h-3 w-4/5 rounded" />
                            </div>
                            <div className="d-flex justify-content-between text-muted small">
                                <div className="d-flex items-center w-[45%]">
                                    <SkeletonBlock className="w-4 h-4 me-2 rounded-sm" />
                                    <SkeletonBlock className="h-3 w-3/4 rounded" />
                                </div>
                                <div className="d-flex items-center w-[45%]">
                                    <SkeletonBlock className="w-20 h-4 me-2 rounded-sm" />
                                    <SkeletonBlock className="h-3 w-3/4 rounded" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div
                    className="listing-footer-item border-0"
                    style={{ padding: '15px 20px', backgroundColor: '#f8f9fa', borderTop: '1px solid #eee' }}
                >
                    <div className="d-flex align-items-center justify-content-between gap-2 w-100">
                        <SkeletonBlock className="w-10 h-10 rounded-full" />
                        <div className="catdWraps d-flex items-center">
                            <SkeletonBlock className="w-[32px] h-[32px] rounded-full mr-2" />
                            <SkeletonBlock className="w-[100px] h-4 rounded" />
                        </div>

                        <div className="listing-rates text-end">
                            <div className="d-flex align-items-center gap-1 text-sm mb-1">
                                {[...Array(5)].map((_, i) => (
                                    <SkeletonBlock key={i} className="w-4 h-4 rounded-sm" />
                                ))}
                            </div>
                            <SkeletonBlock className="w-[80px] h-3 rounded" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};



export default function TrendingStoreList({ stores }: { stores: Business[] }) {
    const [loading, setLoading] = useState(true);
    const [userDetails, setUserDetails] = useState<any>(null);
    const [favourites, setFavourites] = useState<string[]>([]);
    const [compareStores, setCompareStores] = useState<string[]>([]); // 🔹 NEW
    const router = useRouter();

    // const getUrl = (name: string) => `/business-listing-details/${formatSlug(name)}`;
    const getUrl = (name?: string) =>
        `/business-listing-details/${formatSlug(name ?? '')}`;


    const renderStars = (rating: number) => {
        const stars = [];
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 >= 0.5;

        for (let i = 0; i < fullStars; i++) {
            stars.push(<BsStarFill className="text-warning" key={`full-${i}`} />);
        }
        if (hasHalfStar) {
            stars.push(<BsStarFill className="text-warning" key="half" />);
        }
        const emptyStars = 5 - stars.length;
        for (let i = 0; i < emptyStars; i++) {
            stars.push(<BsStar className="text-warning" key={`empty-${i}`} />);
        }
        return stars;
    };

    // Load favourites & compare on mount
    useEffect(() => {
        const storedDetails = localStorage.getItem('UserDetails');
        if (storedDetails) {
            const parsed = JSON.parse(storedDetails);
            setUserDetails(parsed);

            GetfavouriteListByUserId().then((res) => {
                const favIds = (res?.data || []).map((fav: any) => fav.businessId);
                setFavourites(favIds);
                localStorage.setItem("Favourites", JSON.stringify(favIds));
                //  notify navbar (same tab)
                window.dispatchEvent(new Event("favourites-updated"));
                setLoading(false);
            });
        } else {
            setLoading(false);
        }

        // 🔹 Load compare list from localStorage
        const storedCompare = localStorage.getItem("CompareStores");
        if (storedCompare) {
            setCompareStores(JSON.parse(storedCompare));
        }
    }, []);

    // ----- FAVOURITE -----
    const isFavourite = (id: string) => favourites.includes(id);

    const handleFavourite = async (storeId: string) => {
        if (!userDetails) {
            router.push('/login');
            return;
        }

        const currentlyFav = isFavourite(storeId);

        try {
            const payload = {
                businessId: storeId,
                isFav: !currentlyFav,
            };

            await CreateFavourite(payload);

            let updatedList;
            if (currentlyFav) {
                updatedList = favourites.filter((id) => id !== storeId);
            } else {
                updatedList = [...favourites, storeId];
            }

            setFavourites(updatedList);
            localStorage.setItem("Favourites", JSON.stringify(updatedList));

            window.dispatchEvent(new StorageEvent("storage", {
                key: "Favourites",
                newValue: JSON.stringify(updatedList),
            }));
        } catch (error) {
            console.error("Error updating favourite:", error);
        }
    };

    // ----- COMPARE -----
    const isCompared = (id: string) => compareStores.includes(id);

    const handleCompare = (storeId: string) => {
        if (!userDetails) {
            router.push('/login');
            return;
        }

        let updatedList;

        if (isCompared(storeId)) {
            updatedList = compareStores.filter((id) => id !== storeId);
        } else {
            if (compareStores.length >= 4) {
                SweetAlertService.warning({ message: "You can only compare up to 4 stores." });
                return;
            }
            updatedList = [...compareStores, storeId];
        }

        setCompareStores(updatedList);
        localStorage.setItem("CompareStores", JSON.stringify(updatedList));

        window.dispatchEvent(new StorageEvent("storage", {
            key: "CompareStores",
            newValue: JSON.stringify(updatedList)
        }));
    };

    return (
        <>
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
                    {loading ? (
                        Array.from({ length: 4 }).map((_, index) => (
                            <SwiperSlide key={`skeleton-${index}`} className="flex h-auto">
                                <SkeletonCard />
                            </SwiperSlide>
                        ))
                    ) : stores.length === 0 ? (
                        <div className="flex items-center justify-center h-full text-center">
                            No trending stores found
                        </div>

                    ) : (
                        stores.map((store) => (
                            <SwiperSlide className="flex h-auto" key={store.id} style={{ height: '100%' }}>
                                <div className="singlelisting-item bg-light-primary border-0">
                                    <div className="listing-top-item">
                                        <div style={{ position: 'relative', width: '100%', height: '250px' }}>
                                            <Link href={getUrl(store.name)} className="topLink">

                                                <div className="position-absolute start-0 top-0 ms-3 mt-3 z-2">
                                                    <div className="d-flex align-items-center justify-content-start gap-2">
                                                        <span className="badge badge-xs text-uppercase listOpen">
                                                            Open
                                                        </span>
                                                    </div>
                                                </div>

                                                {store.logoImageUrl ? (
                                                    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
                                                        <Image
                                                            src={store.logoImageUrl}
                                                            alt={store.name}
                                                            fill
                                                            className="img-fluid"
                                                            style={{ objectFit: 'cover' }}
                                                        />
                                                    </div>
                                                ) : (
                                                    <div style={{
                                                        width: '100%',
                                                        height: '100%',
                                                        backgroundColor: '#e9ecef',
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        justifyContent: 'center'
                                                    }}>
                                                        <span className="text-muted">No Image</span>
                                                    </div>
                                                )}
                                            </Link>
                                            <div className="position-absolute end-0 bottom-0 me-3 mb-3 z-2 flex gap-2">
                                                <div className="row gap-2">
                                                    <button
                                                        onClick={() => handleCompare(store.id)}
                                                        className="bookmarkList bg-transparent border-0"
                                                        data-tooltip-id="compare-tooltip"
                                                        data-tooltip-content={
                                                            isCompared(store.id) ? "Remove from compare" : "Add to compare"
                                                        }
                                                    >
                                                        {isCompared(store.id) ? (
                                                            <BiGitCompare className="text-primary" />
                                                        ) : (
                                                            <BiGitCompare />
                                                        )}
                                                    </button>
                                                    <Tooltip
                                                        id="compare-tooltip"
                                                        place="top"
                                                        className="!bg-gray-900 !text-white px-3 py-1 rounded-md text-sm shadow-md"
                                                        style={{ whiteSpace: "nowrap", maxWidth: "none" }}
                                                    />


                                                    <button
                                                        onClick={() => handleFavourite(store.id)}
                                                        className="bookmarkList bg-transparent border-0"
                                                        data-tooltip-id="favorite-tooltip"
                                                        data-tooltip-content={
                                                            isFavourite(store.id) ? "Remove from favourite" : "Add to favourite"
                                                        }
                                                    >
                                                        {isFavourite(store.id) ? (
                                                            <BsSuitHeartFill className="text-danger" />
                                                        ) : (
                                                            <BsSuitHeart />
                                                        )}
                                                    </button>
                                                    <Tooltip
                                                        id="favorite-tooltip"
                                                        place="top"
                                                        className="!bg-gray-900 !text-white px-3 py-1 rounded-md text-sm shadow-md"
                                                        style={{ whiteSpace: "nowrap", maxWidth: "none" }}
                                                    />
                                                </div>
                                            </div>




                                        </div>

                                        <div className="listing-middle-item px-3 py-4 !h-auto flex" style={{ flexGrow: 1 }}>
                                            <div className="d-flex align-items-start gap-3">
                                                <div className="listing-avatar flex-shrink-0">
                                                    <Link href={getUrl(store.name)} className="avatarImg">
                                                        <div className="w-[60px] h-[60px] rounded-full overflow-hidden bg-white">
                                                            {store.logoImageUrl ? (
                                                                <Image
                                                                    src={store.logoImageUrl}
                                                                    alt={store.name}
                                                                    fill
                                                                    className="object-cover w-full h-full"
                                                                />
                                                            ) : (
                                                                <div className="bg-secondary w-full h-full flex items-center justify-center">
                                                                    <span className="text-white text-sm">LOGO</span>
                                                                </div>
                                                            )}
                                                        </div>
                                                    </Link>
                                                </div>

                                                <div className="listing-details w-100 mt-2">
                                                    <h4 className="listingTitle mb-1 d-flex align-items-center gap-2">
                                                        <Link
                                                            href={getUrl(store.name)}
                                                            className="titleLink text-dark text-decoration-none"
                                                        >
                                                            {store.name}
                                                        </Link>
                                                        <span className="verified">
                                                            <BsPatchCheckFill className="text-success" />
                                                        </span>
                                                    </h4>
                                                    {/* <p className="mb-2 text-muted text-sm leading-snug line-clamp-2 h-[2.5rem] overflow-hidden">
                                                        {store.address.address?.substring(0, 50)}..., {store.address.city}
                                                    </p> */}
                                                    <div className="listing-info-details d-flex justify-content-between text-muted small">
                                                        <div className="list-calls d-flex align-items-center">
                                                            <BsTelephone className="me-2" />
                                                            {store.phoneNumber || 'N/A'}
                                                        </div>
                                                        <div className="list-distance d-flex align-items-center">
                                                            <BsGeoAlt className="me-2" />
                                                            {store.address.city}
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
                                                        href={getUrl(store.name)}

                                                        className="d-flex align-items-center justify-content-start gap-2 text-decoration-none text-dark"
                                                    >
                                                        <span
                                                            className="catIcon"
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
                                                            {store.businessTypeName}
                                                        </span>
                                                    </Link>
                                                </div>

                                                <div className="listing-rates text-end d-flex flex-column align-items-end">
                                                    <span className="d-flex align-items-center gap-1 text-sm" style={{ fontSize: '14px' }}>
                                                        {renderStars(store.averageRattings)}
                                                    </span>
                                                    <span
                                                        className="text-muted mt-2"
                                                        style={{ fontSize: '13px', color: '#6c757d' }}
                                                    >
                                                        ({store.noOfUsers} Reviews)
                                                    </span>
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
        </>
    );
}

