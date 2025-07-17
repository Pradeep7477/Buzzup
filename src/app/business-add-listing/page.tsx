'use client'
import React, { useState, ChangeEvent } from 'react'
import Link from 'next/link'
import dynamic from 'next/dynamic'
import { useForm, FieldError, FieldErrorsImpl, Merge, FieldValues, useFieldArray } from 'react-hook-form'
import axios from 'axios'
import Select, { MultiValue, SingleValue } from 'react-select';
import AdminNavbar from '../components/navbar/admin-navbar'
import AdminSidebar from '../components/admin/admin-sidebar'
import ImageUplod from '../components/admin/image-uplod'

import { FaFile, FaHeart } from 'react-icons/fa6'
import { BsArrowRightCircle, BsFeather, BsGeoAlt, BsImages, BsPatchQuestionFill, BsPlusCircle, BsStopwatch, BsX } from 'react-icons/bs'
import BackToTop from '../components/back-to-top'
import { UseFormRegister, UseFormSetValue, UseFormWatch, } from 'react-hook-form';

type ImageUploadProps<T extends FieldValues> = {
    register: UseFormRegister<T>;
    setValue: UseFormSetValue<T>;
    watch: UseFormWatch<T>;
};

type FormData = {
    title: string;
    category: string;
    keywords?: string;
    about: string;
    address: string;
    city: string;
    state: string;
    postalCode: string;
    zipCode: string;
    is24x7: boolean;
    menuItems: MenuItem[];
    coupons: Coupon[];
    logo?: string;
    featuredImages?: string[];
    galleryFiles?: Array<{
        type: 'image' | 'pdf';
        data: string;
        name: string;
    }>;
    mondayOpening: { value: string; label: string };
    mondayClosing: { value: string; label: string };
    tuesdayOpening: { value: string; label: string };
    tuesdayClosing: { value: string; label: string };
    wednesdayOpening: { value: string; label: string };
    wednesdayClosing: { value: string; label: string };
    thursdayOpening: { value: string; label: string };
    thursdayClosing: { value: string; label: string };
    fridayOpening: { value: string; label: string };
    fridayClosing: { value: string; label: string };
    saturdayOpening: { value: string; label: string };
    saturdayClosing: { value: string; label: string };
    sundayOpening: { value: string; label: string };
    sundayClosing: { value: string; label: string };
    [key: `feature_${number}`]: boolean;
};

type MenuItem = {
    category: string;
    name: string;
    price: string;
};

type Coupon = {
    code: string;
    discountType: 'percentage' | 'fixed';
    discountValue: number;
    validFrom: string;
    validUntil: string;
    minOrderAmount?: number;
    maxDiscountAmount?: number;
    applicableCategories?: string[];
    applicableItems?: string[];
};


type SelectOption = {
    value: string;
    label: string;
};

type TimeOption = {
    value: string;
    label: string;
};

export default function BusinessAddListing() {
    const {
        register,
        handleSubmit,
        formState: { errors },
        control,
        setValue,
        watch
    } = useForm<FormData>({
        defaultValues: {
            menuItems: []
        }
    });

    const { fields, append, remove } = useFieldArray({
        control,
        name: "menuItems"
    });

    const [submitting, setSubmitting] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');
    const [errorMessage, setErrorMessage] = useState('');
    const [currentMenuItem, setCurrentMenuItem] = useState<MenuItem>({
        category: '',
        name: '',
        price: ''
    });

    const options: SelectOption[] = [
        { value: '1', label: 'Liquor Store' },
        { value: '2', label: 'Pub' },
        { value: '3', label: 'Night Club' },
        { value: '4', label: 'Beer Bar' },
        { value: '5', label: 'Cocktail Lounge' },
        { value: '6', label: 'Wine Shop' },
        { value: '7', label: 'Brewery' },
        { value: '8', label: 'Other Alcohol Services' },
    ];

    const city: SelectOption[] = [
        { value: '1', label: 'Bhopal' },
        { value: '2', label: 'Indore' },
        { value: '3', label: 'Panna' },
        { value: '4', label: 'Jabalpur' },
        { value: '5', label: 'Gwalior' },
        { value: '6', label: 'Satna' },
        { value: '7', label: 'Katani' },
        { value: '8', label: 'Chhatarpur' },
    ]

    const time: SelectOption[] = [
        { value: 'closed', label: 'Closed' },
        { value: '1:00 AM', label: '1 :00 AM' },
        { value: '2:00 AM', label: '2 :00 AM' },
        { value: '3:00 AM', label: '3 :00 AM' },
        { value: '4:00 AM', label: '4 :00 AM' },
        { value: '5:00 AM', label: '5 :00 AM' },
        { value: '6:00 AM', label: '6 :00 AM' },
        { value: '7:00 AM', label: '7 :00 AM' },
        { value: '8:00 AM', label: '8 :00 AM' },
        { value: '9:00 AM', label: '9 :00 AM' },
        { value: '10:00 AM', label: '10 :00 AM' },
        { value: '11:00 AM', label: '11 :00 AM' },
        { value: '12:00 AM', label: '12 :00 AM' },
        { value: '1:00 PM', label: '1 :00 PM' },
        { value: '2:00 PM', label: '2 :00 PM' },
        { value: '3:00 PM', label: '3 :00 PM' },
        { value: '4:00 PM', label: '4 :00 PM' },
        { value: '5:00 PM', label: '5 :00 PM' },
        { value: '6:00 PM', label: '6 :00 PM' },
        { value: '7:00 PM', label: '7 :00 PM' },
        { value: '8:00 PM', label: '8 :00 PM' },
        { value: '9:00 PM', label: '9 :00 PM' },
        { value: '10:00 PM', label: '10 :00 PM' },
        { value: '11:00 PM', label: '11 :00 PM' },
        { value: '12:00 PM', label: '12 :00 PM' },
    ]

    const menu: SelectOption[] = [
        { value: '1', label: 'Cocktails' },
        { value: '2', label: 'Whiskey' },
        { value: '3', label: 'Beer' },
        { value: '4', label: 'Wine' },
        { value: '5', label: 'Shots & Mixers' },
        { value: '6', label: 'Bar Snacks' },
        { value: '7', label: 'Hookah/Sheesha' },
        { value: '8', label: 'Mocktails' },
    ];

    const features = [
        "Live Music",
        "Happy Hour",
        "Outdoor Seating",
        "Dance Floor",
        "Smoking Area",
        "Hookah/Sheesha Available",
        "Ladies Night",
        "DJ Available",
        "Bar Games (Darts, Pool)",
        "Bottle Service",
        "Craft Beer Available",
        "Whiskey Collection",
        "Cocktail Specials",
        "Open Late",
        "21+ Age Only",
        "Private Events/Parties",
        "Accepts Credit Cards",
        "Home Delivery (Liquor)",
        "Lounge Seating"
    ];

    const days = [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday"
    ];

    const handleMenuChange = (e: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setCurrentMenuItem(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleMenuCategoryChange = (selected: SingleValue<SelectOption>) => {
        if (selected) {
            setCurrentMenuItem(prev => ({
                ...prev,
                category: selected.value
            }));
        }
    };

    const addMenuItem = () => {
        if (currentMenuItem.category && currentMenuItem.name && currentMenuItem.price) {
            append(currentMenuItem);
            setCurrentMenuItem({
                category: '',
                name: '',
                price: ''
            });
        }
    };

    const [currentCoupon, setCurrentCoupon] = useState<Coupon>({
        code: '',
        discountType: 'percentage',
        discountValue: 0,
        validFrom: new Date().toISOString().split('T')[0],
        validUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        minOrderAmount: undefined,
        maxDiscountAmount: undefined,
        applicableCategories: [],
        applicableItems: []
    });

    const { fields: couponFields, append: appendCoupon, remove: removeCoupon } = useFieldArray({
        control,
        name: "coupons"
    });

    const handleCouponChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setCurrentCoupon(prev => ({
            ...prev,
            [name]: name === 'discountValue' || name === 'minOrderAmount' || name === 'maxDiscountAmount'
                ? Number(value)
                : value
        }));
    };

    const handleCouponCategoryChange = (selected: MultiValue<SelectOption>) => {
        setCurrentCoupon(prev => ({
            ...prev,
            applicableCategories: selected ? selected.map(opt => opt.value) : []
        }));
    };

    const handleCouponItemChange = (selected: MultiValue<SelectOption>) => {
        setCurrentCoupon(prev => ({
            ...prev,
            applicableItems: selected ? selected.map(opt => opt.value) : []
        }));
    };

    const addCoupon = () => {
        if (currentCoupon.code && currentCoupon.discountValue > 0) {
            appendCoupon(currentCoupon);
            setCurrentCoupon({
                code: '',
                discountType: 'percentage',
                discountValue: 0,
                validFrom: new Date().toISOString().split('T')[0],
                validUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
                minOrderAmount: undefined,
                maxDiscountAmount: undefined,
                applicableCategories: [],
                applicableItems: []
            });
        }
    };

    const onSubmit = async (data: FormData) => {
        try {
            setSubmitting(true);
            setSuccessMessage('');
            setErrorMessage('');

            const formData = {
                ...data,
                features: features.filter((_, index) => data[`feature_${index}` as keyof FormData]),
                workingHours: days.map(day => {
                    const dayLower = day.toLowerCase();
                    const opening = data[`${dayLower}Opening` as keyof FormData] as TimeOption;
                    const closing = data[`${dayLower}Closing` as keyof FormData] as TimeOption;

                    return {
                        day,
                        openingTime: opening?.value || 'Closed',
                        closingTime: closing?.value || 'Closed'
                    };
                }),
                is24x7: data.is24x7 || false
            };

            console.log('Form data to be submitted:', formData);
            setSuccessMessage('Listing submitted successfully!');
        } catch (error) {
            console.error('Submission error:', error);
            setErrorMessage('Failed to submit listing. Please try again.');
        } finally {
            setSubmitting(false);
        }
    };

    const renderError = (error: FieldError | Merge<FieldError, FieldErrorsImpl<any>> | undefined) => {
        if (!error) return null;
        return <div className="invalid-feedback">{error.message as React.ReactNode}</div>;
    };

    return (
        <>
            <AdminNavbar />

            <section className="p-0">
                <div className="container-fluid p-0">
                    <div className="row user-dashboard g-0">
                        <AdminSidebar />
                        <div className="col-xl-10 col-lg-9 col-md-12 pt-lg-0 pt-5">
                            <div className="user-dashboard-box bg-light">
                                <div className="dashHeader p-xl-5 p-4 pb-xl-0 pb-0 py-lg-0 py-5">
                                    <h2 className="fw-medium mb-0">Add Business</h2>
                                </div>

                                <div className="dashCaption p-xl-5 p-3 p-md-4">
                                    {successMessage && (
                                        <div className="alert alert-success mb-4">
                                            {successMessage}
                                        </div>
                                    )}
                                    {errorMessage && (
                                        <div className="alert alert-danger mb-4">
                                            {errorMessage}
                                        </div>
                                    )}

                                    <form onSubmit={handleSubmit(onSubmit)}>

                                        <div className="row align-items-start g-4 mb-lg-5 mb-4">
                                            <div className="col-xl-12 col-lg-12 col-md-12">
                                                <div className="card rounded-3 shadow-sm">
                                                    <div className="card-header py-4 px-4">
                                                        <h4 className="fs-5 fw-medium"><FaFile className="text-primary me-2" />Basic Informations</h4>
                                                    </div>
                                                    <div className="card-body">
                                                        <div className="row">
                                                            <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12">
                                                                <div className="form-group form-border">
                                                                    <label className="lableTitle">Listing Title<BsPatchQuestionFill className="lableTip" data-bs-toggle="tooltip" data-bs-title="Name of your business" /></label>
                                                                    <input
                                                                        type="text"
                                                                        className={`form-control rounded ${errors.title ? 'is-invalid' : ''}`}
                                                                        placeholder="Decathlon Sport House"
                                                                        {...register('title', { required: 'Listing title is required' })}
                                                                    />
                                                                    {renderError(errors.title)}
                                                                </div>
                                                            </div>
                                                            <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12">
                                                                <div className="form-group form-border">
                                                                    <label className="lableTitle">Category</label>
                                                                    <div className="selects">
                                                                        <Select<SelectOption>
                                                                            placeholder="Eat & Drinking"
                                                                            options={options}
                                                                            className={`categories form-control ${errors.category ? 'is-invalid' : ''}`}
                                                                            onChange={(selected) => {
                                                                                if (selected) {
                                                                                    setValue('category', selected.value, { shouldValidate: true });
                                                                                }
                                                                            }}
                                                                            value={options.find(option => option.value === watch('category'))}
                                                                        />
                                                                        {renderError(errors.category)}
                                                                    </div>
                                                                </div>
                                                            </div>
                                                            <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12">
                                                                <div className="form-group form-border">
                                                                    <label className="lableTitle">Keywords<BsPatchQuestionFill className="lableTip" data-bs-toggle="tooltip" data-bs-title="Maximum 10 keywords related with business" /></label>
                                                                    <input
                                                                        type="text"
                                                                        className="form-control rounded"
                                                                        placeholder="Type keywords by comma's"
                                                                        {...register('keywords')}
                                                                    />
                                                                </div>
                                                            </div>
                                                            <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12">
                                                                <div className="form-group form-border">
                                                                    <label className="lableTitle">About Listing</label>
                                                                    <textarea
                                                                        className={`form-control rounded ht-150 ${errors.about ? 'is-invalid' : ''}`}
                                                                        placeholder="Describe your business"
                                                                        {...register('about', {
                                                                            required: 'About listing is required',
                                                                            minLength: {
                                                                                value: 50,
                                                                                message: 'Description should be at least 50 characters'
                                                                            }
                                                                        })}
                                                                    ></textarea>
                                                                    {renderError(errors.about)}
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="row align-items-start g-4 mb-lg-5 mb-4">
                                            <div className="col-xl-12 col-lg-12 col-md-12">
                                                <div className="card rounded-3 shadow-sm">
                                                    <div className="card-header py-4 px-4">
                                                        <h4 className="fs-5 fw-medium"><BsGeoAlt className="text-primary me-2" />Add Location</h4>
                                                    </div>
                                                    <div className="card-body">
                                                        <div className="row">
                                                            <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12">
                                                                <div className="form-group form-border">
                                                                    <label className="lableTitle">Address</label>
                                                                    <input
                                                                        type="text"
                                                                        className={`form-control rounded ${errors.address ? 'is-invalid' : ''}`}
                                                                        placeholder="202 Near houset market"
                                                                        {...register('address', { required: 'Address is required' })}
                                                                    />
                                                                    {renderError(errors.address)}
                                                                </div>
                                                            </div>
                                                            <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12">
                                                                <div className="form-group form-border">
                                                                    <label className="lableTitle">City</label>
                                                                    <div className="selects">
                                                                        <Select
                                                                            options={city}
                                                                            placeholder="City, Country or zip"
                                                                            className={`location form-control ${errors.city ? 'is-invalid' : ''}`}
                                                                            onChange={(selected) => {
                                                                                if (selected) {
                                                                                    setValue('city', selected.value, { shouldValidate: true });
                                                                                }
                                                                            }}
                                                                        />
                                                                        {renderError(errors.city)}
                                                                    </div>
                                                                </div>
                                                            </div>
                                                            <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12">
                                                                <div className="form-group form-border">
                                                                    <label className="lableTitle">State</label>
                                                                    <input
                                                                        type="text"
                                                                        className={`form-control rounded ${errors.state ? 'is-invalid' : ''}`}
                                                                        placeholder="State"
                                                                        {...register('state', { required: 'State is required' })}
                                                                    />
                                                                    {renderError(errors.state)}
                                                                </div>
                                                            </div>

                                                            <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12">
                                                                <div className="form-group form-border">
                                                                    <label className="lableTitle">Postal Code</label>
                                                                    <input
                                                                        type="text"
                                                                        className={`form-control rounded ${errors.postalCode ? 'is-invalid' : ''}`}
                                                                        placeholder="Postal Code"
                                                                        {...register('postalCode', {
                                                                            required: 'Postal code is required',
                                                                            pattern: {
                                                                                value: /^[0-9]+$/,
                                                                                message: 'Postal code should contain only numbers'
                                                                            }
                                                                        })}
                                                                    />
                                                                    {renderError(errors.postalCode)}
                                                                </div>
                                                            </div>

                                                            <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12">
                                                                <div className="form-group form-border">
                                                                    <label className="lableTitle">Zip-Code</label>
                                                                    <input
                                                                        type="text"
                                                                        className={`form-control rounded ${errors.zipCode ? 'is-invalid' : ''}`}
                                                                        placeholder="Zip Code"
                                                                        {...register('zipCode', {
                                                                            required: 'Zip code is required',
                                                                            pattern: {
                                                                                value: /^[0-9]+$/,
                                                                                message: 'Zip code should contain only numbers'
                                                                            }
                                                                        })}
                                                                    />
                                                                    {renderError(errors.zipCode)}
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="row align-items-start g-4 mb-lg-5 mb-4">
                                            <div className="col-xl-12 col-lg-12 col-md-12">
                                                <div className="card rounded-3 shadow-sm">
                                                    <div className="card-header py-4 px-4">
                                                        <h4 className="fs-5 fw-medium"><BsImages className="text-primary me-2" />Logo & Gallery</h4>
                                                    </div>
                                                    <ImageUplod
                                                        onLogoUpload={(file) => setValue('logo', file)}
                                                        onFeaturedUpload={(files) => setValue('featuredImages', files)}
                                                        onGalleryUpload={(files) => setValue('galleryFiles', files)}
                                                    />
                                                </div>
                                            </div>

                                        </div>

                                        <div className="row align-items-start g-4 mb-lg-5 mb-4">
                                            <div className="col-xl-12 col-lg-12 col-md-12">
                                                <div className="card rounded-3 shadow-sm">
                                                    <div className="card-header py-4 px-4">
                                                        <h4 className="fs-5 fw-medium"><BsStopwatch className="text-primary me-2" />Working Hours</h4>
                                                    </div>
                                                    <div className="card-body">
                                                        <div className="row">
                                                            {days.map(day => {
                                                                const dayLower = day.toLowerCase();
                                                                return (
                                                                    <div className="form-group form-border" key={day}>
                                                                        <div className="row align-items-center g-3">
                                                                            <label className="lableTitle col-lg-2 col-md-2">{day}</label>
                                                                            <div className="col-lg-5 col-md-5">
                                                                                <Select
                                                                                    className={`openingtime chosen-select border ${errors[`${dayLower}Opening` as keyof FormData] ? 'is-invalid' : ''}`}
                                                                                    options={time}
                                                                                    placeholder="Opening Time"
                                                                                    onChange={(selected) => {
                                                                                        if (selected) {
                                                                                            setValue(`${dayLower}Opening` as keyof FormData, selected, { shouldValidate: true });
                                                                                        }
                                                                                    }}
                                                                                />
                                                                                {renderError(errors[`${dayLower}Opening` as keyof FormData] as FieldError)}
                                                                            </div>
                                                                            <div className="col-lg-5 col-md-5">
                                                                                <Select
                                                                                    className={`closingtime chosen-select border ${errors[`${dayLower}Closing` as keyof FormData] ? 'is-invalid' : ''}`}
                                                                                    options={time}
                                                                                    placeholder="Closing Time"
                                                                                    onChange={(selected) => {
                                                                                        if (selected) {
                                                                                            setValue(`${dayLower}Closing` as keyof FormData, selected, { shouldValidate: true });
                                                                                        }
                                                                                    }}
                                                                                />
                                                                                {renderError(errors[`${dayLower}Closing` as keyof FormData] as FieldError)}
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                );
                                                            })}

                                                            <div className="form-check mt-4 ps-5">
                                                                <input
                                                                    id="t24"
                                                                    className="form-check-input"
                                                                    type="checkbox"
                                                                    {...register('is24x7')}
                                                                />
                                                                <label htmlFor="t24" className="form-check-label text-dark">This Business open 7x24</label>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="row align-items-start g-4 mb-lg-5 mb-4">
                                            <div className="col-xl-12 col-lg-12 col-md-12">
                                                <div className="card rounded-3 shadow-sm">
                                                    <div className="card-header py-4 px-4">
                                                        <h4 className="fs-5 fw-medium"><BsFeather className="text-primary me-2" />Features</h4>
                                                    </div>
                                                    <div className="card-body">
                                                        <div className="amenitiesFeatures">
                                                            <ul className="p-0 row align-items-start justify-content-start g-4">
                                                                {features.map((feature, index) => (
                                                                    <li key={index} className="col-xl-4 col-lg-4 col-md-4 col-sm-6">
                                                                        <div className="form-check">
                                                                            <input
                                                                                id={`am${index}`}
                                                                                className="form-check-input"
                                                                                type="checkbox"
                                                                                {...register(`feature_${index}` as keyof FormData)}
                                                                            />
                                                                            <label htmlFor={`am${index}`} className="form-check-label">{feature}</label>
                                                                        </div>
                                                                    </li>
                                                                ))}
                                                            </ul>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="row align-items-start g-4 mb-lg-5 mb-4">
                                            <div className="col-xl-12 col-lg-12 col-md-12">
                                                <div className="card rounded-3 shadow-sm">
                                                    <div className="card-header py-4 px-4">
                                                        <h4 className="fs-5 fw-medium"><i className="bi bi-tags text-primary me-2"></i>Add Menus</h4>
                                                    </div>
                                                    <div className="card-body">
                                                        <div className="row">
                                                            <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12">
                                                                <div className="form-group form-border">
                                                                    <label className="lableTitle">Item Name</label>
                                                                    <input
                                                                        type="text"
                                                                        className="form-control rounded"
                                                                        placeholder="Item Name"
                                                                        name="name"
                                                                        value={currentMenuItem.name}
                                                                        onChange={handleMenuChange}
                                                                    />
                                                                </div>
                                                            </div>
                                                            <div className="col-xl-6 col-lg-6 col-md-6 col-sm-12">
                                                                <div className="form-group form-border">
                                                                    <label className="lableTitle">Choose Category<BsPatchQuestionFill className="lableTip" data-bs-toggle="tooltip" data-bs-title="Choose your Item Category" /></label>
                                                                    <div className="selects">
                                                                        <Select
                                                                            className="categories form-control"
                                                                            options={menu}
                                                                            placeholder="All Categories"
                                                                            value={menu.find(option => option.value === currentMenuItem.category)}
                                                                            onChange={handleMenuCategoryChange}
                                                                        />
                                                                    </div>
                                                                </div>
                                                            </div>
                                                            <div className="col-xl-6 col-lg-6 col-md-6 col-sm-12">
                                                                <div className="form-group form-border">
                                                                    <label className="lableTitle">Item Price in USD</label>
                                                                    <input
                                                                        type="text"
                                                                        className="form-control rounded"
                                                                        placeholder="Price"
                                                                        name="price"
                                                                        value={currentMenuItem.price}
                                                                        onChange={handleMenuChange}
                                                                    />
                                                                </div>
                                                            </div>

                                                            <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12">
                                                                <div className="d-flex align-items-center justify-content-between gap-3">
                                                                    <div className="addItem">
                                                                        <button
                                                                            type="button"
                                                                            className="btn btn-sm btn-light-primary fw-medium rounded-pill"
                                                                            onClick={addMenuItem}
                                                                            disabled={!currentMenuItem.category || !currentMenuItem.name || !currentMenuItem.price}
                                                                        >
                                                                            <BsPlusCircle className="me-1" />Add Item
                                                                        </button>
                                                                    </div>
                                                                </div>
                                                            </div>

                                                            {fields.length > 0 && (
                                                                <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12 mt-4">
                                                                    <h6>Added Menu Items:</h6>
                                                                    <div className="table-responsive">
                                                                        <table className="table table-striped">
                                                                            <thead>
                                                                                <tr>
                                                                                    <th>Item Name</th>
                                                                                    <th>Category</th>
                                                                                    <th>Price</th>
                                                                                    <th>Action</th>
                                                                                </tr>
                                                                            </thead>
                                                                            <tbody>
                                                                                {fields.map((item, index) => (
                                                                                    <tr key={item.id}>
                                                                                        <td>{item.name}</td>
                                                                                        <td>{menu.find(m => m.value === item.category)?.label}</td>
                                                                                        <td>${item.price}</td>
                                                                                        <td>
                                                                                            <button
                                                                                                type="button"
                                                                                                className="btn btn-sm btn-outline-danger"
                                                                                                onClick={() => remove(index)}
                                                                                            >
                                                                                                <BsX /> Remove
                                                                                            </button>
                                                                                        </td>
                                                                                    </tr>
                                                                                ))}
                                                                            </tbody>
                                                                        </table>
                                                                    </div>
                                                                </div>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="row align-items-start g-4 mb-lg-5 mb-4">
                                            <div className="col-xl-12 col-lg-12 col-md-12">
                                                <div className="card rounded-3 shadow-sm">
                                                    <div className="card-header py-4 px-4">
                                                        <h4 className="fs-5 fw-medium"><i className="bi bi-percent text-primary me-2"></i>Add Coupons</h4>
                                                    </div>
                                                    <div className="card-body">
                                                        <div className="row">
                                                            <div className="col-xl-6 col-lg-6 col-md-6 col-sm-12">
                                                                <div className="form-group form-border">
                                                                    <label className="lableTitle">Coupon Code</label>
                                                                    <input
                                                                        type="text"
                                                                        className="form-control rounded"
                                                                        placeholder="e.g. SUMMER20"
                                                                        name="code"
                                                                        value={currentCoupon.code}
                                                                        onChange={handleCouponChange}
                                                                    />
                                                                </div>
                                                            </div>
                                                            <div className="col-xl-6 col-lg-6 col-md-6 col-sm-12">
                                                                <div className="form-group form-border">
                                                                    <label className="lableTitle">Discount Type</label>
                                                                    <select
                                                                        className="form-control rounded"
                                                                        name="discountType"
                                                                        value={currentCoupon.discountType}
                                                                        onChange={handleCouponChange}
                                                                    >
                                                                        <option value="percentage">Percentage</option>
                                                                        <option value="fixed">Fixed Amount</option>
                                                                    </select>
                                                                </div>
                                                            </div>
                                                            <div className="col-xl-6 col-lg-6 col-md-6 col-sm-12">
                                                                <div className="form-group form-border">
                                                                    <label className="lableTitle">
                                                                        {currentCoupon.discountType === 'percentage' ? 'Discount Percentage' : 'Discount Amount'}
                                                                    </label>
                                                                    <input
                                                                        type="number"
                                                                        className="form-control rounded"
                                                                        placeholder={currentCoupon.discountType === 'percentage' ? "e.g. 20" : "e.g. 5"}
                                                                        name="discountValue"
                                                                        value={currentCoupon.discountValue}
                                                                        onChange={handleCouponChange}
                                                                        min="0"
                                                                        max={currentCoupon.discountType === 'percentage' ? "100" : undefined}
                                                                    />
                                                                </div>
                                                            </div>
                                                            <div className="col-xl-6 col-lg-6 col-md-6 col-sm-12">
                                                                <div className="form-group form-border">
                                                                    <label className="lableTitle">Minimum Order Amount</label>
                                                                    <input
                                                                        type="number"
                                                                        className="form-control rounded"
                                                                        placeholder="No minimum"
                                                                        name="minOrderAmount"
                                                                        value={currentCoupon.minOrderAmount || ''}
                                                                        onChange={handleCouponChange}
                                                                        min="0"
                                                                    />
                                                                </div>
                                                            </div>
                                                            <div className="col-xl-6 col-lg-6 col-md-6 col-sm-12">
                                                                <div className="form-group form-border">
                                                                    <label className="lableTitle">Valid From</label>
                                                                    <input
                                                                        type="date"
                                                                        className="form-control rounded"
                                                                        name="validFrom"
                                                                        value={currentCoupon.validFrom}
                                                                        onChange={handleCouponChange}
                                                                        min={new Date().toISOString().split('T')[0]}
                                                                    />
                                                                </div>
                                                            </div>
                                                            <div className="col-xl-6 col-lg-6 col-md-6 col-sm-12">
                                                                <div className="form-group form-border">
                                                                    <label className="lableTitle">Valid Until</label>
                                                                    <input
                                                                        type="date"
                                                                        className="form-control rounded"
                                                                        name="validUntil"
                                                                        value={currentCoupon.validUntil}
                                                                        onChange={handleCouponChange}
                                                                        min={currentCoupon.validFrom}
                                                                    />
                                                                </div>
                                                            </div>
                                                            {currentCoupon.discountType === 'percentage' && (
                                                                <div className="col-xl-6 col-lg-6 col-md-6 col-sm-12">
                                                                    <div className="form-group form-border">
                                                                        <label className="lableTitle">Maximum Discount Amount</label>
                                                                        <input
                                                                            type="number"
                                                                            className="form-control rounded"
                                                                            placeholder="No maximum"
                                                                            name="maxDiscountAmount"
                                                                            value={currentCoupon.maxDiscountAmount || ''}
                                                                            onChange={handleCouponChange}
                                                                            min="0"
                                                                        />
                                                                    </div>
                                                                </div>
                                                            )}
                                                            <div className="col-xl-6 col-lg-6 col-md-6 col-sm-12">
                                                                <div className="form-group form-border">
                                                                    <label className="lableTitle">Applicable Categories (Leave empty for all)</label>
                                                                    <Select
                                                                        isMulti
                                                                        options={menu}
                                                                        className="categories form-control"
                                                                        placeholder="Select categories"
                                                                        value={menu.filter(option => currentCoupon.applicableCategories?.includes(option.value))}
                                                                        onChange={handleCouponCategoryChange}
                                                                    />
                                                                </div>
                                                            </div>
                                                            <div className="col-xl-6 col-lg-6 col-md-6 col-sm-12">
                                                                <div className="form-group form-border">
                                                                    <label className="lableTitle">Applicable Items (Leave empty for all in selected categories)</label>
                                                                    <Select
                                                                        isMulti
                                                                        options={fields.map(item => ({ value: item.name, label: item.name }))}
                                                                        className="items form-control"
                                                                        placeholder="Select specific items"
                                                                        value={fields
                                                                            .filter(item => currentCoupon.applicableItems?.includes(item.name))
                                                                            .map(item => ({ value: item.name, label: item.name }))}
                                                                        onChange={handleCouponItemChange}
                                                                    />
                                                                </div>
                                                            </div>

                                                            <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12">
                                                                <div className="d-flex align-items-center justify-content-between gap-3">
                                                                    <div className="addItem">
                                                                        <button
                                                                            type="button"
                                                                            className="btn btn-sm btn-light-primary fw-medium rounded-pill"
                                                                            onClick={addCoupon}
                                                                            disabled={!currentCoupon.code || currentCoupon.discountValue <= 0}
                                                                        >
                                                                            <BsPlusCircle className="me-1" />Add Coupon
                                                                        </button>
                                                                    </div>
                                                                </div>
                                                            </div>

                                                            {couponFields.length > 0 && (
                                                                <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12 mt-4">
                                                                    <h6>Added Coupons:</h6>
                                                                    <div className="table-responsive">
                                                                        <table className="table table-striped">
                                                                            <thead>
                                                                                <tr>
                                                                                    <th>Code</th>
                                                                                    <th>Discount</th>
                                                                                    <th>Valid Dates</th>
                                                                                    <th>Min Order</th>
                                                                                    <th>Applicability</th>
                                                                                    <th>Action</th>
                                                                                </tr>
                                                                            </thead>
                                                                            <tbody>
                                                                                {couponFields.map((coupon, index) => (
                                                                                    <tr key={coupon.id}>
                                                                                        <td><strong>{coupon.code}</strong></td>
                                                                                        <td>
                                                                                            {coupon.discountType === 'percentage'
                                                                                                ? `${coupon.discountValue}%`
                                                                                                : `$${coupon.discountValue}`}
                                                                                            {coupon.maxDiscountAmount && coupon.discountType === 'percentage' && (
                                                                                                <span className="text-muted small d-block">(Max ${coupon.maxDiscountAmount})</span>
                                                                                            )}
                                                                                        </td>
                                                                                        <td>
                                                                                            {new Date(coupon.validFrom).toLocaleDateString()} -<br />
                                                                                            {new Date(coupon.validUntil).toLocaleDateString()}
                                                                                        </td>
                                                                                        <td>
                                                                                            {coupon.minOrderAmount
                                                                                                ? `$${coupon.minOrderAmount}`
                                                                                                : 'None'}
                                                                                        </td>
                                                                                        <td>
                                                                                            {(coupon.applicableItems || []).length > 0 && (
                                                                                                <span className="text-muted small d-block">
                                                                                                    {(coupon.applicableItems || []).length} specific items
                                                                                                </span>
                                                                                            )}
                                                                                        </td>
                                                                                        <td>
                                                                                            <button
                                                                                                type="button"
                                                                                                className="btn btn-sm btn-outline-danger"
                                                                                                onClick={() => removeCoupon(index)}
                                                                                            >
                                                                                                <BsX /> Remove
                                                                                            </button>
                                                                                        </td>
                                                                                    </tr>
                                                                                ))}
                                                                            </tbody>
                                                                        </table>
                                                                    </div>
                                                                </div>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="row align-items-start g-4 mb-lg-5 mb-4">
                                            <div className="col-xl-12 col-lg-12 col-md-12">
                                                <button
                                                    type="submit"
                                                    className="btn btn-primary rounded-pill fw-medium"
                                                    disabled={submitting}
                                                >
                                                    {submitting ? 'Submitting...' : 'Publish & Preview'}
                                                    {!submitting && <BsArrowRightCircle className="ms-2" />}
                                                </button>
                                            </div>
                                        </div>
                                    </form>

                                    <div className="row align-items-start g-4">
                                        <div className="col-xl-12 col-lg-12 col-md-12">
                                            <p className="text-muted m-0">© {new Date().getFullYear()} ListingHub. Develop with <FaHeart className="ms-1 text-danger"></FaHeart> By <Link href="https://shreethemes.in/" target="_blank">Shreethemes</Link></p>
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
    )
}