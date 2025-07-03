'use client';
import React, { useState } from 'react';
import { BsFunnel, BsStarFill } from 'react-icons/bs'
import Link from "next/link";
import RangeSlider from './range-slider';
import RangeAdvanceFilterSlider from './range-advance-filter-slider';


import { categoryData } from "@/app/data/data"


interface FilterProps {
    filters: {
        rating: string;
        categories: string[];
        amenities: string[];
    };
    setFilters: React.Dispatch<React.SetStateAction<{
        rating: string;
        categories: string[];
        amenities: string[];
    }>>;
}


const ListSidebarOne: React.FC<FilterProps> = ({ filters, setFilters }) => {
    if (!filters) return <p>Loading Filters...</p>;
    const [priceRange, setPriceRange] = useState<[number, number]>([20, 80]);

    const handleRatingChange = (value: string) => {
        setFilters((prev) => ({ ...prev, rating: value }));
    };

    const handleCategoryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { id, checked } = e.target;
        setFilters((prev) => {
            const categories = checked
                ? [...prev.categories, id]
                : prev.categories.filter((cat) => cat !== id);
            return { ...prev, categories };
        });
    };
    const uniqueCategories = Array.from(new Set(categoryData.map((item) => item.title)));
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

                                <div className="filter-search-box mb-4">
                                    <div className="form-group form-border mb-0">
                                        <input type="text" className="form-control" placeholder="Search listing.." />
                                    </div>
                                </div>

                                <div className="prtsTypes mb-4">
                                    <div className="filterButton">
                                        {['all', '3', '4', '5'].map((rating) => (
                                            <div className="filterFlex" key={rating}>
                                                <input
                                                    type="radio"
                                                    className="btn-check"
                                                    name="ratingsfilter"
                                                    id={`rating-${rating}`}
                                                    checked={filters.rating === rating}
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

                                <div className="filter-search-box mb-4">
                                    <div className="filtersearch-title">
                                        <h6 className="mb-2 lh-base text-sm text-uppercase fw-medium">Categories</h6>
                                    </div>
                                    <div className="row align-items-center justify-content-between gy-2">
                                        <div className="col-xl-12 col-lg-12 col-md-12">
                                            <div className="d-flex align-items-center justify-content-center flex-wrap gap-2 mb-3">
                                                {uniqueCategories.map((category) => (
                                                    <div className="form-checks flex-fill" key={category}>
                                                        <input
                                                            type="checkbox"
                                                            className="btn-check"
                                                            id={category}
                                                            checked={filters.categories.includes(category)}
                                                            onChange={handleCategoryChange}
                                                        />
                                                        <label
                                                            className="btn btn-sm btn-secondary rounded-1 fw-medium full-width"
                                                            htmlFor={category}
                                                        >
                                                            {category}
                                                        </label>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>


                                <div className="filter-search-box mb-4">
                                    <div className="filtersearch-title">
                                        <h6 className="mb-2 lh-base text-sm text-uppercase fw-medium">
                                            Price Range in INR
                                        </h6>
                                    </div>
                                    <div className="row align-items-center justify-content-between">
                                        <div className="col-12">
                                            <RangeAdvanceFilterSlider value={priceRange} onChange={setPriceRange} />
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
                                            <RangeSlider />
                                        </div>
                                    </div>
                                </div>

                                <div className="filter-search-box mb-4">
                                    <div className="filtersearch-title">
                                        <h6 className="mb-2 lh-base text-sm text-uppercase fw-medium">Amenities</h6>
                                    </div>
                                    <div className="row align-items-center justify-content-between gy-2">

                                        <div className="col-6">
                                            <div className="form-check">
                                                <input className="form-check-input" type="checkbox" id="aircondition" />
                                                <label className="form-check-label" htmlFor="aircondition">Air Condition</label>
                                            </div>
                                        </div>

                                        <div className="col-6">
                                            <div className="form-check">
                                                <input className="form-check-input" type="checkbox" id="liveMusic" />
                                                <label className="form-check-label" htmlFor="liveMusic">Live Music</label>
                                            </div>
                                        </div>

                                        <div className="col-6">
                                            <div className="form-check">
                                                <input className="form-check-input" type="checkbox" id="djSetup" />
                                                <label className="form-check-label" htmlFor="djSetup">DJ Setup</label>
                                            </div>
                                        </div>

                                        <div className="col-6">
                                            <div className="form-check">
                                                <input className="form-check-input" type="checkbox" id="danceFloor" />
                                                <label className="form-check-label" htmlFor="danceFloor">Dance Floor</label>
                                            </div>
                                        </div>

                                        <div className="col-6">
                                            <div className="form-check">
                                                <input className="form-check-input" type="checkbox" id="parking" />
                                                <label className="form-check-label" htmlFor="parking">Parking</label>
                                            </div>
                                        </div>

                                        <div className="col-6">
                                            <div className="form-check">
                                                <input className="form-check-input" type="checkbox" id="smokingArea" />
                                                <label className="form-check-label" htmlFor="smokingArea">Smoking Area</label>
                                            </div>
                                        </div>

                                        <div className="col-6">
                                            <div className="form-check">
                                                <input className="form-check-input" type="checkbox" id="cocktails" />
                                                <label className="form-check-label" htmlFor="cocktails">Signature Cocktails</label>
                                            </div>
                                        </div>

                                        <div className="col-6">
                                            <div className="form-check">
                                                <input className="form-check-input" type="checkbox" id="ladiesNight" />
                                                <label className="form-check-label" htmlFor="ladiesNight">Ladies Night</label>
                                            </div>
                                        </div>

                                        <div className="col-6">
                                            <div className="form-check">
                                                <input className="form-check-input" type="checkbox" id="karaoke" />
                                                <label className="form-check-label" htmlFor="karaoke">Karaoke</label>
                                            </div>
                                        </div>

                                        <div className="col-6">
                                            <div className="form-check">
                                                <input className="form-check-input" type="checkbox" id="valetService" />
                                                <label className="form-check-label" htmlFor="valetService">Valet Service</label>
                                            </div>
                                        </div>

                                    </div>
                                </div>


                                <div className="form-group filter_button mb-0">
                                    <button type="submit" className="btn btn-primary fw-medium full-width">Save & Update</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Link href="#filterSlider" data-bs-toggle="offcanvas" data-bs-target="#filterSlider" aria-controls="filterSlider" className="fixed-bottom z-sticky d-lg-none filterButtons"><BsFunnel className="" />Filter Options</Link>
        </>

    )
}
export default ListSidebarOne;