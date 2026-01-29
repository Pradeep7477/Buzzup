'use client';
import React, { useState, useEffect } from 'react';
import { BsFunnel, BsStarFill } from 'react-icons/bs';
import Link from "next/link";
import RangeSlider from './range-slider';
import RangeAdvanceFilterSlider from './range-advance-filter-slider';
import { getBusinessCategoryList, getBusinessFeatureList } from '@/app/services/endUser-services';
import { Offcanvas } from "bootstrap";



interface Category {
    id: string;
    name: string;
}

interface Feature {
    id: string;
    name: string;
}

interface FilterProps {
    onFiltersChange: (filters: any) => void;
    hasLocation?: boolean;
    currentLocation?: { lat: number; lng: number; address: string } | null;
}

const ListSidebarOne: React.FC<FilterProps> = ({
    onFiltersChange,
    hasLocation = false,
    currentLocation = null
}) => {
    const [categories, setCategories] = useState<Category[]>([]);
    const [features, setFeatures] = useState<Feature[]>([]);
    const [loading, setLoading] = useState<boolean>(true);

    const [geoLoading, setGeoLoading] = useState(true);
    const [selectedRating, setSelectedRating] = useState<string>('all');
    const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
    const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);
    const [priceRange, setPriceRange] = useState<[number, number]>([0, 20000]);
    const [distanceRange, setDistanceRange] = useState<[number, number]>([0, 50]);
    const [searchTerm, setSearchTerm] = useState<string>('');

    const [latitude, setLatitude] = useState<number | null>(null);
    const [longitude, setLongitude] = useState<number | null>(null);

    useEffect(() => {
        if (currentLocation) {
            setLatitude(currentLocation.lat);
            setLongitude(currentLocation.lng);
        } else {
            if (navigator.geolocation) {
                navigator.geolocation.getCurrentPosition(
                    (position) => {
                        setLatitude(position.coords.latitude);
                        setLongitude(position.coords.longitude);
                        setGeoLoading(false);
                    },
                    (error) => {
                        console.error("Error getting location:", error);
                        setLatitude(20.5937);
                        setLongitude(78.9629);
                        setGeoLoading(false);
                    }
                );
            }

        }
    }, [currentLocation]);

    // useEffect(() => {
    //     if (navigator.geolocation) {
    //         navigator.geolocation.getCurrentPosition(
    //             (position) => {
    //                 setLatitude(position.coords.latitude);
    //                 setLongitude(position.coords.longitude);
    //                 setGeoLoading(false);
    //             },
    //             (error) => {
    //                 console.error("Error getting location:", error);
    //                 setLatitude(20.5937);
    //                 setLongitude(78.9629);
    //                 setGeoLoading(false);
    //             }
    //         );
    //     } else {
    //         console.log("Geolocation is not supported by this browser.");
    //         setLatitude(20.5937);
    //         setLongitude(78.9629);
    //         setGeoLoading(false);
    //     }
    // }, []);

    // Fetch categories and features on component mount
    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                const [categoriesResponse, featuresResponse] = await Promise.all([
                    getBusinessCategoryList(),
                    getBusinessFeatureList()
                ]);

                if (categoriesResponse?.isSuccessful && categoriesResponse.data) {
                    setCategories(categoriesResponse.data);
                }

                if (featuresResponse?.isSuccessful && featuresResponse.data) {
                    setFeatures(featuresResponse.data);
                }
            } catch (error) {
                console.error('Failed to fetch filter data:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    // Remove the automatic filter application useEffect
    // Filters will now only be applied when the Apply Filter button is clicked

    // Handle rating change
    const handleRatingChange = (value: string) => {
        setSelectedRating(value);
    };

    // Handle category change
    const handleCategoryChange = (categoryId: string) => {
        const updatedCategories = selectedCategories.includes(categoryId)
            ? selectedCategories.filter(id => id !== categoryId)
            : [...selectedCategories, categoryId];

        setSelectedCategories(updatedCategories);
    };

    // Handle feature change
    const handleFeatureChange = (featureId: string) => {
        const updatedFeatures = selectedFeatures.includes(featureId)
            ? selectedFeatures.filter(id => id !== featureId)
            : [...selectedFeatures, featureId];

        setSelectedFeatures(updatedFeatures);
    };



 

    const closeFilterOffcanvas = () => {
        const offcanvasEl = document.getElementById("filterSlider");

        if (!offcanvasEl) return;

        const bsOffcanvas = Offcanvas.getInstance(offcanvasEl);

        if (bsOffcanvas) {
            bsOffcanvas.hide();
        }

        setTimeout(() => {
    document
        .querySelectorAll(".offcanvas-backdrop")
        .forEach(el => el.remove());

    document.body.classList.remove("offcanvas-open");
    document.body.style.overflow = "";
}, 300);

    };



    // Apply filters manually
    const applyFilters = () => {
        if (latitude === null || longitude === null) {
            console.warn('Location not available yet');
            return;
        }

        const filters = {
            rating: selectedRating,
            categories: selectedCategories,
            amenities: selectedFeatures,
            priceRange: priceRange,
            distanceRange: distanceRange,
            searchTerm: searchTerm.trim(),
            latitude: latitude,
            longitude: longitude
        };

        onFiltersChange(filters);

        // close filter in mobile view onclick of apply filter

        closeFilterOffcanvas();
    };

    // Clear all filters
    const clearFilters = () => {
        // Reset all local state
        setSelectedRating('all');
        setSelectedCategories([]);
        setSelectedFeatures([]);
        setPriceRange([0, 20000]);
        setDistanceRange([0, 50]);
        setSearchTerm('');

        // Prepare the minimal filter object with only required fields
        const filters = {
            pageNumber: 1,
            latitude: latitude,
            longitude: longitude
        };

        onFiltersChange(filters);
        closeFilterOffcanvas();
    };

    if (loading) {
        return (
            <div className="searchingSidebar pe-xl-5">
                <div className="text-center py-5">
                    <div className="spinner-border text-primary" role="status">
                        <span className="visually-hidden">Loading filters...</span>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <>
            <div className="searchingSidebar pe-xl-5">
                <div className="offcanvas offcanvas-start largeshow" data-bs-scroll="true" tabIndex={-1} id="filterSlider" aria-labelledby="filterSliderLabel">
                    <div className="offcanvas-header border-bottom py-3">
                        <h3 className="h5">Filters</h3>
                        <button type="button" className="btn-close text-sm d-lg-none" data-bs-dismiss="offcanvas" data-bs-target="#filterSidebar" aria-label="Close"></button>
                    </div>
                    <div className="offcanvas-body overflow-x-hidden p-4 p-lg-0" id="filterSliderLabel">
                        <div className="searchInner">
                            <div className="search-inner">

                                {/* Search Box */}
                                <div className="filter-search-box mb-4">
                                    <div className="form-group form-border mb-0">
                                        <input
                                            type="text"
                                            className="form-control"
                                            placeholder="Search Stores"
                                            value={searchTerm}
                                            onChange={(e) => setSearchTerm(e.target.value)}
                                        />
                                    </div>
                                </div>

                                {/* Rating Filter */}
                                <div className="prtsTypes mb-4">
                                    <div className="filtersearch-title">
                                        <h6 className="mb-2 lh-base text-sm text-uppercase fw-medium">Rating</h6>
                                    </div>
                                    <div className="filterButton">
                                        {['all', '3', '4', '5'].map((rating) => (
                                            <div className="filterFlex" key={rating}>
                                                <input
                                                    type="radio"
                                                    className="btn-check"
                                                    name="ratingsfilter"
                                                    id={`rating-${rating}`}
                                                    checked={selectedRating === rating}
                                                    onChange={() => handleRatingChange(rating)}
                                                />
                                                <label className="btn" htmlFor={`rating-${rating}`}>
                                                    <BsStarFill className="me-1" />
                                                    {rating === 'all' ? 'All' : `${rating}.0+`}
                                                </label>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Categories Filter */}
                                <div className="filter-search-box mb-4">
                                    <div className="filtersearch-title">
                                        <h6 className="mb-2 lh-base text-sm text-uppercase fw-medium">Categories</h6>
                                    </div>
                                    <div className="row align-items-center justify-content-between gy-2">
                                        <div className="col-xl-12 col-lg-12 col-md-12">
                                            {categories.length === 0 ? (
                                                <div className="text-center py-2">
                                                    <small className="text-muted">Loading categories...</small>
                                                </div>
                                            ) : (
                                                <div className="d-flex align-items-center justify-content-center flex-wrap gap-2 mb-3">
                                                    {categories.map((category) => (
                                                        <div className="form-checks flex-fill" key={category.id}>
                                                            <input
                                                                type="checkbox"
                                                                className="btn-check"
                                                                id={`category-${category.id}`}
                                                                checked={selectedCategories.includes(category.id)}
                                                                onChange={() => handleCategoryChange(category.id)}
                                                            />
                                                            <label
                                                                className="btn btn-sm btn-secondary rounded-1 fw-medium full-width"
                                                                htmlFor={`category-${category.id}`}
                                                                title={category.name}
                                                            >
                                                                {category.name}
                                                            </label>
                                                        </div>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                {/* Price Range Filter */}
                                <div className="filter-search-box mb-4">
                                    <div className="filtersearch-title">
                                        <h6 className="mb-2 lh-base text-sm text-uppercase fw-medium">
                                            Price Range in INR
                                        </h6>
                                    </div>
                                    <div className="row align-items-center justify-content-between">
                                        <div className="col-12">
                                            <RangeAdvanceFilterSlider
                                                value={priceRange}
                                                onChange={(newRange) => {
                                                    setPriceRange(newRange);
                                                }}
                                                min={0}
                                                max={100000}
                                                step={50}
                                            />
                                        </div>
                                    </div>
                                </div>

                                {/* Distance Filter */}
                                <div className="filter-search-box mb-4">
                                    <div className="filtersearch-title">
                                        <h6 className="mb-2 lh-base text-sm text-uppercase fw-medium">
                                            Distance Filter in Km
                                        </h6>
                                    </div>
                                    <div className="row align-items-center justify-content-between">
                                        <div className="col-12">
                                            <RangeSlider
                                                value={distanceRange}
                                                onChange={(newRange) => {
                                                    setDistanceRange(newRange);
                                                }}
                                                min={0}
                                                max={100}
                                                step={5}
                                            />
                                        </div>
                                    </div>
                                </div>

                                {/* Amenities/Features Filter */}
                                <div className="filter-search-box mb-4">
                                    <div className="filtersearch-title">
                                        <h6 className="mb-2 lh-base text-sm text-uppercase fw-medium">Amenities</h6>
                                    </div>
                                    <div className="row align-items-center justify-content-between gy-2">
                                        {features.length === 0 ? (
                                            <div className="col-12 text-center py-2">
                                                <small className="text-muted">Loading amenities...</small>
                                            </div>
                                        ) : (
                                            features.map((feature) => (
                                                <div className="col-6" key={feature.id}>
                                                    <div className="form-check">
                                                        <input
                                                            className="form-check-input"
                                                            type="checkbox"
                                                            id={`feature-${feature.id}`}
                                                            checked={selectedFeatures.includes(feature.id)}
                                                            onChange={() => handleFeatureChange(feature.id)}
                                                        />
                                                        <label
                                                            className="form-check-label"
                                                            htmlFor={`feature-${feature.id}`}
                                                            title={feature.name}
                                                        >
                                                            {feature.name}
                                                        </label>
                                                    </div>
                                                </div>
                                            ))
                                        )}
                                    </div>
                                </div>

                                {/* Filter Action Buttons */}
                                <div className="form-group mb-3">
                                    <button
                                        type="button"
                                        className="btn btn-primary fw-medium full-width  mb-3"
                                        onClick={applyFilters}
                                    >
                                        Apply Filter
                                    </button>
                                    <button
                                        type="button"
                                        className="btn btn-outline-secondary fw-medium full-width mb-3"
                                        onClick={clearFilters}
                                    >
                                        Clear All Filters
                                    </button>

                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Link
                href="#filterSlider"
                data-bs-toggle="offcanvas"
                data-bs-target="#filterSlider"
                aria-controls="filterSlider"
                className="fixed-bottom z-sticky d-lg-none filterButtons"
            >
                <BsFunnel className="" />Filter Options
            </Link>
        </>
    );
};

export default ListSidebarOne;