'use client'
import React, { useState, ChangeEvent, useEffect, useRef } from 'react'
import Link from 'next/link'
import dynamic from 'next/dynamic'
import { useForm, FieldError, FieldErrorsImpl, Merge, FieldValues, useFieldArray } from 'react-hook-form'
import axios from 'axios'
import Select, { MultiValue, SingleValue } from 'react-select';
import AdminNavbar from '../components/navbar/admin-navbar'
import AdminSidebar from '../components/admin/admin-sidebar'
import ImageUplod from '../components/admin/image-uplod';
// import ImageUplod from '../components/admin/business-Image-upload';
import adminServices, { getBusinessCategoryList, getBusinessMenuCategoryList, getBusinessFeatureList } from '../services/admin-services';
import { FaFile, FaHeart } from 'react-icons/fa6'
import { BsArrowLeftCircle, BsArrowRightCircle, BsFeather, BsGeoAlt, BsImages, BsPatchQuestionFill, BsPlusCircle, BsStopwatch, BsX } from 'react-icons/bs'
import BackToTop from '../components/back-to-top'
import { UseFormRegister, UseFormSetValue, UseFormWatch, } from 'react-hook-form';
import { useRouter, useSearchParams } from 'next/navigation';
import { useParams } from 'next/navigation';
import { Suspense } from 'react';
import SweetAlertService from '../services/SweetAlertService';
import { MapProvider } from '@/google-maps/map-provider';
import { MapComponent } from '@/google-maps/component/map';

interface Props {
    params: { id: string };
}

type ImageUplodProps = {
    initialLogo?: string;
    initialBackground?: string;
    initialGallery?: string[];
    onLogoUpload?: (file: string) => void;
    onBackgroundUpload?: (files: string[]) => void;
    onGalleryUpload?: (files: string[]) => void;
};


interface GalleryFile {
    type: 'image' | 'pdf';
    data: string;
    name: string;
}
export interface Feature {
    value: string;
    label: string;
}

export interface BusinessType {
    value: string;
    label: string;
}

export interface MenuType {
    value: string;
    label: string;
}
type FormData = {
    name: string;
    businessTypeId: string;
    keywords?: string;
    about: string;
    firstName: string;
    lastName: string;
    email: string;
    mobileNumber: string;
    websiteURL: string,
    socialMediaURL: string,
    secondaryContactNumber: string;
    businessAddressReq: {
        address: string;
        city: string;
        stateId: string;
        countryId: string;
        zipcode: string;
        longitude: number;
        latitude: number;
    };
    is24x7: boolean;
    featuresId: string[];
    logoImageUrl?: string;
    backgroundImage?: string;
    galleryImage?: string[];

    workingHoursReq: {
        day: string;
        openingTime: string;
        closingTime: string;
    }[];
    menuItemsReq: {
        categoryId: string;
        itemName: string;
        itemPrice: number;
        menuImage?: string;
    }[];
    isCoupon: boolean;
    businessCouponReqs: {
        code: string;
        discountType: string;
        discountValue: number;
        couponImage?: string;
        maxDiscountAmount?: number;
        minOrderAmount?: number;
        validFrom: string;
        validUntil: string;
        applicableCategories?: string[];
        applicableItems?: string[];
    }[];
    businessStatus: string;
    metaTitle: string;
    metaDescription: string;
    metaKeyword: string;
};

type MenuItem = {
    categoryId: string;
    itemName: string;
    itemPrice: number;
    menuImage?: string;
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
    couponImage?: string;
};

type SelectOption = {
    value: string;
    label: string;
};

type TimeOption = {
    value: string;
    label: string;
};

type ImageUploadFieldProps = {
    id: string;
    label: string;
    value: string;
    onChange: (value: string) => void;
};

const ImageUploadField: React.FC<ImageUploadFieldProps> = ({ id, label, value, onChange }) => {

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                onChange(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleRemove = () => {
        onChange('');
    };

    return (
        <div className="form-group form-border">
            <label className="lableTitle">{label}</label>
            <div className="d-flex align-items-center gap-3">
                <div className="flex-grow-1">
                    <div className="custom-file">
                        <input
                            type="file"
                            id={id}
                            className="custom-file-input d-none"
                            accept="image/*"
                            onChange={handleFileChange}
                        />
                        <label
                            htmlFor={id}
                            className="btn btn-outline-secondary w-100 text-start"
                        >
                            {value ? 'Change Image' : 'Choose Image'}
                        </label>
                    </div>
                </div>
                {value && (
                    <div className="flex-shrink-0 position-relative">
                        <img
                            src={value}
                            alt="Preview"
                            width="50"
                            height="50"
                            className="rounded border"
                        />
                        <button
                            type="button"
                            className="btn btn-sm btn-danger position-absolute top-0 end-0 p-0"
                            style={{ transform: 'translate(50%, -50%)' }}
                            onClick={handleRemove}
                        >
                            <BsX size={16} />
                        </button>
                    </div>
                )}
            </div>
            <small className="text-muted d-block mt-1">
                {value ? 'Image selected' : 'No image chosen'}
            </small>
        </div>
    );
};


export default function BusinessAddListing() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <BusinessAddListingContent />
        </Suspense>
    );
}

function BusinessAddListingContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const id = searchParams.get('id');


    const [featureOptions, setFeatureOptions] = useState<Feature[]>([]);
    const [businessTypeOptions, setBusinessTypeOptions] = useState<BusinessType[]>([]);
    const [menuCategoryOptions, setmenuCategoryOptions] = useState<MenuType[]>([]);
    const [isEditMode, setIsEditMode] = useState(false);
    const [businessId, setBusinessId] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [showMap, setShowMap] = useState(true);
    const [selectedMapLocation, setSelectedMapLocation] = useState<{
        lat: number;
        lng: number;
        address: string;
    } | null>(null);


    const {
        register,
        handleSubmit,
        formState: { errors },
        control,
        setValue,
        watch,
        reset,
        getValues
    } = useForm<FormData>({
        defaultValues: {
            name: '',
            businessTypeId: '',
            keywords: '',
            about: '',
            firstName: '',
            lastName: '',
            email: '',
            mobileNumber: '',
            websiteURL: '',
            socialMediaURL: '',
            secondaryContactNumber: '',
            businessAddressReq: {
                address: '',
                city: '',
                stateId: '',
                countryId: '',
                zipcode: '',
                longitude: 0,
                latitude: 0
            },
            is24x7: false,
            featuresId: [],
            logoImageUrl: '',
            backgroundImage: '',
            galleryImage: [],
            workingHoursReq: [],
            menuItemsReq: [],
            isCoupon: false,
            businessCouponReqs: [],
            businessStatus: '',
            metaTitle: '',
            metaDescription: '',
            metaKeyword: '',
        }
    });

    // Watch image fields
    const logoImageUrl = watch('logoImageUrl');
    const backgroundImage = watch('backgroundImage');
    const galleryImage = watch('galleryImage');

    const handleMapLocationSelect = (geocodingResults: any[]) => {
        if (geocodingResults && geocodingResults[0]) {
            const result = geocodingResults[0];
            const location = result.geometry.location;

            // Extract address components
            const addressComponents = result.address_components;
            let city = '';
            let state = '';
            let country = '';
            let zipcode = '';

            addressComponents.forEach((component: any) => {
                const types = component.types;
                if (types.includes('locality')) {
                    city = component.long_name;
                } else if (types.includes('administrative_area_level_1')) {
                    state = component.long_name;
                } else if (types.includes('country')) {
                    country = component.long_name;
                } else if (types.includes('postal_code')) {
                    zipcode = component.long_name;
                }
            });

            // Update form fields with selected location
            setValue('businessAddressReq.address', result.formatted_address);
            setValue('businessAddressReq.latitude', location.lat());
            setValue('businessAddressReq.longitude', location.lng());

            // ---- Dynamic City ----
            if (city) {
                let cityOption = cityOptions.find(
                    opt => opt.label.toLowerCase() === city.toLowerCase()
                );

                if (!cityOption) {
                    cityOption = { value: city, label: city };
                    setCityOptions(prev => [...prev, cityOption!]); // safe because we just created it
                }

                setValue('businessAddressReq.city', cityOption.label);
            }

            // ---- Dynamic State ----
            if (state) {
                let stateOption = stateOptions.find(
                    opt =>
                        opt.value.toLowerCase() === state.toLowerCase() ||
                        opt.label.toLowerCase() === state.toLowerCase()
                );

                if (!stateOption) {
                    stateOption = { value: state, label: state };
                    setStateOptions(prev => [...prev, stateOption!]);
                }

                setValue('businessAddressReq.stateId', stateOption.value);
            }

            // ---- Dynamic Country ----
            if (country) {
                let countryOption = countryOptions.find(
                    opt => opt.label.toLowerCase() === country.toLowerCase()
                );

                if (!countryOption) {
                    countryOption = { value: country, label: country };
                    setCountryOptions(prev => [...prev, countryOption!]);
                }

                setValue('businessAddressReq.countryId', countryOption.value);
            }

            // ---- Zipcode ----
            if (zipcode) {
                setValue('businessAddressReq.zipcode', zipcode);
            }

            // Save selected map location
            setSelectedMapLocation({
                lat: location.lat(),
                lng: location.lng(),
                address: result.formatted_address,
            });

            // Hide map after selection
            setShowMap(false);
        }
    };



    const { fields: menuFields, append: appendMenu, remove: removeMenu } = useFieldArray({
        control,
        name: "menuItemsReq"
    });

    const { fields: couponFields, append: appendCoupon, remove: removeCoupon } = useFieldArray({
        control,
        name: "businessCouponReqs"
    });

    const [submitting, setSubmitting] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');
    const [errorMessage, setErrorMessage] = useState('');
    const [currentMenuItem, setCurrentMenuItem] = useState<MenuItem>({
        categoryId: '',
        itemName: '',
        itemPrice: 0,
        menuImage: ''
    });

    const [currentCoupon, setCurrentCoupon] = useState<Coupon>({
        code: '',
        discountType: 'percentage',
        discountValue: 0,
        validFrom: new Date().toISOString().split('T')[0],
        validUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        minOrderAmount: undefined,
        maxDiscountAmount: undefined,
        applicableCategories: [],
        applicableItems: [],
        couponImage: '',
    });

    // City Options
    const [cityOptions, setCityOptions] = useState<SelectOption[]>([
        { value: '1', label: 'Mumbai' },
        { value: '2', label: 'Delhi' },
        { value: '3', label: 'Bengaluru' },
        { value: '4', label: 'Hyderabad' },
        { value: '5', label: 'Ahmedabad' },
        { value: '6', label: 'Chennai' },
        { value: '7', label: 'Kolkata' },
        { value: '8', label: 'Pune' },
        { value: '9', label: 'Jaipur' },
        { value: '10', label: 'Lucknow' },
        { value: '11', label: 'Bhopal' },
        { value: '12', label: 'Indore' },
        { value: '13', label: 'Panna' },
        { value: '14', label: 'Jabalpur' },
        { value: '15', label: 'Gwalior' },
        { value: '16', label: 'Satna' },
        { value: '17', label: 'Katni' },
        { value: '18', label: 'Chhatarpur' },
        { value: '19', label: 'Varanasi' },
        { value: '20', label: 'Patna' },
        { value: '21', label: 'Ranchi' },
        { value: '22', label: 'Raipur' },
        { value: '23', label: 'Nagpur' },
        { value: '24', label: 'Kanpur' },
        { value: '25', label: 'Surat' },
    ]);

    // Country Options
    const [countryOptions, setCountryOptions] = useState<SelectOption[]>([
        { value: '1', label: 'India' },
        { value: '2', label: 'Canada' },
        { value: '3', label: 'United Kingdom' },
        { value: '4', label: 'Australia' },
        { value: '5', label: 'United States' },
    ]);

    // State Options
    const [stateOptions, setStateOptions] = useState<SelectOption[]>([
        { value: 'AN', label: 'Andaman and Nicobar Islands' },
        { value: 'AP', label: 'Andhra Pradesh' },
        { value: 'AR', label: 'Arunachal Pradesh' },
        { value: 'AS', label: 'Assam' },
        { value: 'BR', label: 'Bihar' },
        { value: 'CH', label: 'Chandigarh' },
        { value: 'CT', label: 'Chhattisgarh' },
        { value: 'DN', label: 'Dadra and Nagar Haveli and Daman and Diu' },
        { value: 'DL', label: 'Delhi' },
        { value: 'GA', label: 'Goa' },
        { value: 'GJ', label: 'Gujarat' },
        { value: 'HR', label: 'Haryana' },
        { value: 'HP', label: 'Himachal Pradesh' },
        { value: 'JK', label: 'Jammu and Kashmir' },
        { value: 'JH', label: 'Jharkhand' },
        { value: 'KA', label: 'Karnataka' },
        { value: 'KL', label: 'Kerala' },
        { value: 'LA', label: 'Ladakh' },
        { value: 'LD', label: 'Lakshadweep' },
        { value: 'MP', label: 'Madhya Pradesh' },
        { value: 'MH', label: 'Maharashtra' },
        { value: 'MN', label: 'Manipur' },
        { value: 'ML', label: 'Meghalaya' },
        { value: 'MZ', label: 'Mizoram' },
        { value: 'NL', label: 'Nagaland' },
        { value: 'OR', label: 'Odisha' },
        { value: 'PY', label: 'Puducherry' },
        { value: 'PB', label: 'Punjab' },
        { value: 'RJ', label: 'Rajasthan' },
        { value: 'SK', label: 'Sikkim' },
        { value: 'TN', label: 'Tamil Nadu' },
        { value: 'TS', label: 'Telangana' },
        { value: 'TR', label: 'Tripura' },
        { value: 'UP', label: 'Uttar Pradesh' },
        { value: 'UT', label: 'Uttarakhand' },
        { value: 'WB', label: 'West Bengal' },
    ]);


    const timeOptions: TimeOption[] = [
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
            [name]: name === 'itemPrice' ? Number(value) : value
        }));
    };

    const handleMenuCategoryChange = (selected: SingleValue<SelectOption>) => {
        if (selected) {
            setCurrentMenuItem(prev => ({
                ...prev,
                categoryId: selected.value
            }));
        }
    };

    const addMenuItem = () => {
        if (currentMenuItem.categoryId && currentMenuItem.itemName && currentMenuItem.itemPrice > 0) {
            appendMenu(currentMenuItem);
            setCurrentMenuItem({
                categoryId: '',
                itemName: '',
                itemPrice: 0,
                menuImage: ''
            });
        }
    };

    const handleCouponChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setCurrentCoupon(prev => ({
            ...prev,
            [name]: name === 'discountValue' || name === 'minOrderAmount' || name === 'maxDiscountAmount'
                ? Number(value)
                : value
        }));
    };

    const handleCouponCategoryChange = (selectedValues: string[]) => {
        setCurrentCoupon(prev => ({
            ...prev,
            applicableCategories: selectedValues
        }));
    };

    const addCoupon = () => {
        if (currentCoupon.code && currentCoupon.discountValue > 0) {
            appendCoupon({
                ...currentCoupon,
                discountType: currentCoupon.discountType
            });
            setCurrentCoupon({
                code: '',
                discountType: 'percentage',
                discountValue: 0,
                validFrom: new Date().toISOString().split('T')[0],
                validUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
                minOrderAmount: undefined,
                maxDiscountAmount: undefined,
                applicableCategories: [],
                applicableItems: [],
                couponImage: ''
            });
        }
    };

    const [logo, setLogo] = useState<string | null>(null);
    const [backgroundImages, SetBackgroundImage] = useState<string | null>(null);
    const [galleryImages, setGalleryImages] = useState<string[]>([]);


    const prevWorkingHoursRef = useRef<{ day: string; openingTime: string; closingTime: string; }[]>([]);
    const is24x7 = watch('is24x7');
    const firstRender = useRef(true);

    useEffect(() => {
        if (firstRender.current) {
            firstRender.current = false;
            return;
        }

        if (is24x7) {
            // Save current working hours
            prevWorkingHoursRef.current = getValues('workingHoursReq') || [];
            const newWorkingHours = days.map(day => ({
                day,
                openingTime: '12:00 AM',
                closingTime: '12:00 AM'
            }));
            setValue('workingHoursReq', newWorkingHours);
        } else {
            // Restore previous working hours
            setValue('workingHoursReq', prevWorkingHoursRef.current);
        }
    }, [is24x7, setValue, getValues]);

    useEffect(() => {
        setValue('logoImageUrl', logo || '');
        setValue('backgroundImage', backgroundImages || '');
        setValue('galleryImage', galleryImages);
    }, [logo, backgroundImages, galleryImages, setValue]);

    const isCouponChecked = watch('isCoupon');

    useEffect(() => {
        if (!isCouponChecked) {
            setCurrentCoupon({
                code: '',
                discountType: 'percentage',
                discountValue: 0,
                validFrom: new Date().toISOString().split('T')[0],
                validUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
                minOrderAmount: undefined,
                maxDiscountAmount: undefined,
                applicableCategories: [],
                applicableItems: [],
                couponImage: ''
            });
            setValue('businessCouponReqs', []);
        }
    }, [isCouponChecked, setValue]);

    useEffect(() => {
        const fetchInitialData = async () => {
            try {
                // Fetch dropdown options in parallel
                const [features, businessTypes, menuCategories] = await Promise.all([
                    getBusinessFeatureList(),
                    getBusinessCategoryList(),
                    getBusinessMenuCategoryList()
                ]);

                // Set options
                setFeatureOptions(features.map((f: any) => ({
                    value: f.id,
                    label: f.name
                })));

                setBusinessTypeOptions(businessTypes.map((b: any) => ({
                    value: b.id,
                    label: b.name
                })));

                setmenuCategoryOptions(menuCategories.map((m: any) => ({
                    value: m.id,
                    label: m.name
                })));

                if (id && typeof id === 'string') {
                    setBusinessId(id);
                    setIsEditMode(true);

                    // Fetch business details
                    const response = await adminServices.getBusinessDetailsById(id);
                    if (response) {
                        const business = response;

                        // Map API response to form values
                        const formValues: Partial<FormData> = {
                            name: business.name,
                            businessTypeId: business.businessTypeId,
                            keywords: business.keywords || '',
                            about: business.about,
                            firstName: business.firstName,
                            lastName: business.lastName,
                            email: business.email,
                            mobileNumber: business.mobileNumber,
                            websiteURL: business.websiteURL,
                            socialMediaURL: business.socialMediaURL,
                            secondaryContactNumber: business.secondaryContactNumber,
                            businessAddressReq: {
                                ...business.businessAddress
                            },
                            featuresId: business.features ? business.features.map((f: any) => f.id) : [], // Added null check
                            logoImageUrl: business.logoImageUrl,
                            backgroundImage: business.backgroundImage,
                            galleryImage: business.galleryImage,
                            is24x7: business.is24x7,
                            workingHoursReq: business.workingHours,
                            menuItemsReq: business.menuItems ? business.menuItems.map((item: any) => ({
                                categoryId: item.categoryId,
                                itemName: item.itemName,
                                itemPrice: item.itemPrice,
                                menuImage: item.menuImage
                            })) : [], // Added null check for menuItems
                            isCoupon: business.isCoupon,
                            businessStatus: business.businessStatusId,
                            metaTitle: business.metaTitle,
                            metaDescription: business.metaDescription,
                            metaKeyword: business.metaKeyword,
                        };

                        // Add coupons if they exist
                        if (business.businessCoupon && business.businessCoupon.length > 0) {
                            formValues.businessCouponReqs = business.businessCoupon.map((coupon: any) => ({
                                id: coupon.id,
                                code: coupon.code,
                                discountType: coupon.discountType,
                                discountValue: coupon.discountValue,
                                couponImage: coupon.couponImage,
                                maxDiscountAmount: coupon.maxDiscountAmount,
                                minOrderAmount: coupon.minOrderAmount,
                                validFrom: coupon.validFrom.split('T')[0],
                                validUntil: coupon.validUntil.split('T')[0],
                                applicableCategories: coupon.applicableCategories,
                                applicableItems: coupon.applicableItems
                            }));
                        }

                        // Reset form with fetched values
                        reset(formValues as FormData);
                    }
                }
            } catch (error) {
                console.error('Initial data loading failed:', error);
                setErrorMessage('Failed to load business data');
            } finally {
                setIsLoading(false);
            }
        };

        fetchInitialData();
    }, [id, reset]);

    const BUSINESS_STATUS = {
        DRAFT: '688c97065b2b885e6c987251',
        PENDING_APPROVAL: '688c971d5b2b885e6c987252'
    };

    // Utility: fetch lat/lng using Google Geocoder
    const getLatLngFromAddress = async (address: string) => {
        try {
            const geocoder = new google.maps.Geocoder();

            return new Promise<{ lat: number; lng: number } | null>((resolve, reject) => {
                geocoder.geocode({ address }, (results, status) => {
                    if (status === google.maps.GeocoderStatus.OK && results && results[0]) {
                        const location = results[0].geometry.location;
                        resolve({
                            lat: location.lat(),
                            lng: location.lng(),
                        });
                    } else {
                        console.error("Geocoding failed:", status);
                        resolve(null);
                    }
                });
            });
        } catch (err) {
            console.error("Geocoding error:", err);
            return null;
        }
    };


    const submitDraft = async (data: FormData) => {
        try {
            setSubmitting(true);
            setSuccessMessage('');
            setErrorMessage('');

            let addressReq = {
                address: data.businessAddressReq?.address || '',
                city: data.businessAddressReq?.city || '',
                stateId: data.businessAddressReq?.stateId || '',
                countryId: data.businessAddressReq?.countryId || '',
                zipcode: data.businessAddressReq?.zipcode || '',
                longitude: data.businessAddressReq?.longitude || 0,
                latitude: data.businessAddressReq?.latitude || 0,
            };

            // 🟢 If lat/lng missing → fetch from manual address
            if (!addressReq.latitude || !addressReq.longitude) {
                const fullAddress = `${addressReq.address}, ${addressReq.city}, ${addressReq.stateId}, ${addressReq.countryId}, ${addressReq.zipcode}`;
                const coords = await getLatLngFromAddress(fullAddress);
                if (coords) {
                    addressReq.latitude = coords.lat;
                    addressReq.longitude = coords.lng;
                }
            }

            const payload = {
                ...data,
                businessStatus: BUSINESS_STATUS.DRAFT,
                isDraft: true,
                workingHoursReq: data.workingHoursReq || [],
                menuItemsReq: data.menuItemsReq || [],
                businessCouponReqs: data.businessCouponReqs || [],
                featuresId: data.featuresId || [],
                galleryImage: data.galleryImage || [],
                businessAddressReq: addressReq,
            };

            let response;
            if (isEditMode && businessId) {
                response = await adminServices.updateBusiness({ ...payload, id: businessId });
            } else {
                response = await adminServices.createBusiness(payload);
            }

            if (response?.isSuccessful) {
                SweetAlertService.success({ message: response.messageDetail?.message });
                router.push('/bussiness-list');
            }
        } catch (error) {
            console.error('Draft submission error:', error);
            setErrorMessage('Failed to save draft. Please try again.');
        } finally {
            setSubmitting(false);
        }
    };

    // 🟢 Updated Final Submit
    const onSubmit = async (data: FormData) => {
        try {
            setSubmitting(true);
            setSuccessMessage('');
            setErrorMessage('');

            let addressReq = data.businessAddressReq;

            // If lat/lng missing → fetch via geocode
            if (!addressReq.latitude || !addressReq.longitude) {
                const fullAddress = `${addressReq.address}, ${addressReq.city}, ${addressReq.stateId}, ${addressReq.countryId}, ${addressReq.zipcode}`;
                const coords = await getLatLngFromAddress(fullAddress);
                if (coords) {
                    addressReq.latitude = coords.lat;
                    addressReq.longitude = coords.lng;
                }
            }

            let payload;
            if (isEditMode && businessId) {
                const {
                    mobileNumber,
                    businessAddressReq,
                    workingHoursReq,
                    menuItemsReq,
                    businessCouponReqs,
                    ...rest
                } = data;

                payload = {
                    ...rest,
                    id: businessId,
                    phoneNumber: mobileNumber,
                    updateBusinessAddressReq: addressReq,
                    updaetWorkingHoursReq: workingHoursReq,
                    updatemenuItemsReq: menuItemsReq,
                    updatebusinessCouponReqs: businessCouponReqs,
                    businessStatus: BUSINESS_STATUS.PENDING_APPROVAL,
                };
            } else {
                payload = {
                    ...data,
                    businessAddressReq: addressReq,
                    businessStatus: BUSINESS_STATUS.PENDING_APPROVAL,
                };
            }

            let response;
            if (isEditMode && businessId) {
                response = await adminServices.updateBusiness(payload);
            } else {
                response = await adminServices.createBusiness(payload);
            }

            if (response?.isSuccessful) {
                SweetAlertService.success({ message: response.messageDetail?.message });
                router.push('/bussiness-list');
            }
        } catch (error) {
            console.error('Submission error:', error);
            setErrorMessage('Failed to submit. Please try again.');
        } finally {
            setSubmitting(false);
        }
    };


    // Create validation functions
    const validateDraft = (data: FormData): string | null => {
        if (!data.name) return "Business Name is required";
        if (!data.businessTypeId) return "Business Category is required";
        if (!data.email) return "Email is required";
        if (!data.firstName) return "First Name is required";
        if (!data.lastName) return "Last Name is required";
        return null;
    };

    const validateFull = (data: FormData): string | null => {
        const draftError = validateDraft(data);
        if (draftError) return draftError;

        if (!data.about) return "Description is required";
        if (!data.mobileNumber) return "Primary Contact Number is required";
        if (!data.businessAddressReq?.address) return "Address is required";
        if (!data.businessAddressReq?.city) return "City is required";
        if (!data.businessAddressReq?.stateId) return "State is required";
        if (!data.businessAddressReq?.countryId) return "Country is required";
        if (!data.businessAddressReq?.zipcode) return "Zip Code is required";

        // Add any other required field validations...
        if (!data.workingHoursReq || data.workingHoursReq.length === 0) {
            return "Working hours are required";
        }

        return null;
    };

    // Create handlers using handleSubmit
    const handleSaveDraft = handleSubmit(async (data) => {
        const error = validateDraft(data);
        if (error) {
            SweetAlertService.error(error);
            return;
        }
        await submitDraft(data);
    });

    const handleSubmitForApproval = handleSubmit(async (data) => {
        const error = validateFull(data);
        if (error) {
            SweetAlertService.error(error);
            return;
        }
        await onSubmit(data);
    });

    const [isDraftMode, setIsDraftMode] = useState(false);
    const onDraftClick = () => {
        setIsDraftMode(true);
        handleSaveDraft();
    };

    const onApprovalClick = () => {
        setIsDraftMode(false);
        handleSubmitForApproval();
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
                                    <h2 className="fw-medium mb-0">  {isEditMode ? 'Edit Business' : 'Add Business'}</h2>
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

                                    <form>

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
                                                                    <label className="lableTitle">Business Name <span style={{ color: 'red' }}>*</span></label>
                                                                    <input
                                                                        type="text"
                                                                        maxLength={200}
                                                                        className={`form-control rounded ${errors.name ? 'is-invalid' : ''}`}
                                                                        placeholder="Enter Business Name"
                                                                        {...register('name', { required: !isDraftMode && 'Business Name is required.' })}
                                                                    />
                                                                    {renderError(errors.name)}
                                                                </div>
                                                            </div>

                                                            <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12">
                                                                <div className="form-group form-border">
                                                                    <label className="lableTitle">First Name<span style={{ color: 'red' }}>*</span></label>
                                                                    <input
                                                                        type="text"
                                                                        maxLength={100}
                                                                        className={`form-control rounded ${errors.firstName ? 'is-invalid' : ''}`}
                                                                        placeholder="First Name"
                                                                        {...register('firstName', { required: !isDraftMode && 'First name is required.' })}
                                                                    />
                                                                    {renderError(errors.firstName)}
                                                                </div>
                                                            </div>

                                                            <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12">
                                                                <div className="form-group form-border">
                                                                    <label className="lableTitle">Last Name<span style={{ color: 'red' }}>*</span></label>
                                                                    <input
                                                                        type="text"
                                                                        maxLength={50}
                                                                        className={`form-control rounded ${errors.lastName ? 'is-invalid' : ''}`}
                                                                        placeholder="Last Name"
                                                                        {...register('lastName', { required: !isDraftMode && 'Last name is required.' })}
                                                                    />
                                                                    {renderError(errors.lastName)}
                                                                </div>
                                                            </div>

                                                            <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12">
                                                                <div className="form-group form-border">
                                                                    <label className="lableTitle">Email<span style={{ color: 'red' }}>*</span></label>
                                                                    <input
                                                                        type="email"
                                                                        maxLength={50}
                                                                        className={`form-control rounded ${errors.email ? 'is-invalid' : ''}`}
                                                                        placeholder="Email Address"
                                                                        {...register('email', {
                                                                            required: !isDraftMode && 'Email is required.',
                                                                            pattern: {
                                                                                value: /^\S+@\S+$/i,
                                                                                message: 'Invalid email format.'
                                                                            }
                                                                        })}
                                                                    />
                                                                    {renderError(errors.email)}
                                                                </div>
                                                            </div>

                                                            <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12">
                                                                <div className="form-group form-border">
                                                                    <label className="lableTitle">Primary Contact Number<span style={{ color: 'red' }}>*</span></label>
                                                                    <input
                                                                        type="text"
                                                                        maxLength={10}
                                                                        className={`form-control rounded ${errors.mobileNumber ? 'is-invalid' : ''}`}
                                                                        placeholder="Mobile Number"
                                                                        {...register('mobileNumber', {
                                                                            required: !isDraftMode && 'Primary contact number is required.',
                                                                            pattern: {
                                                                                value: /^[0-9]{10}$/,
                                                                                message: 'Invalid contact number.'
                                                                            },
                                                                            maxLength: {
                                                                                value: 10,
                                                                                message: 'Contact number cannot exceed 10 digits.'
                                                                            },
                                                                            minLength: {
                                                                                value: 10,
                                                                                message: 'Contact number must be 10 digits.'
                                                                            }
                                                                        })}
                                                                    />
                                                                    {renderError(errors.mobileNumber)}
                                                                </div>
                                                            </div>

                                                            <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12">
                                                                <div className="form-group form-border">
                                                                    <label className="lableTitle">Secondary Contact Number</label>
                                                                    <input
                                                                        type="text"
                                                                        maxLength={10}
                                                                        className={`form-control rounded ${errors.secondaryContactNumber ? 'is-invalid' : ''}`}
                                                                        placeholder="Secondary Contact Number"
                                                                        {...register('secondaryContactNumber', {
                                                                            pattern: {
                                                                                value: /^[0-9]{10}$/,
                                                                                message: 'Invalid contact number.'
                                                                            },
                                                                            maxLength: {
                                                                                value: 10,
                                                                                message: 'Contact number cannot exceed 10 digits.'
                                                                            },
                                                                            minLength: {
                                                                                value: 10,
                                                                                message: 'Contact number must be 10 digits.'
                                                                            }
                                                                        })}
                                                                    />
                                                                    {renderError(errors.secondaryContactNumber)}
                                                                </div>
                                                            </div>


                                                            <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12">
                                                                <div className="form-group form-border">
                                                                    <label className="lableTitle">Website URL</label>
                                                                    <input
                                                                        type="text"
                                                                        maxLength={100}
                                                                        className="form-control rounded"
                                                                        placeholder="Enter your website url"
                                                                        {...register('websiteURL')}
                                                                    />
                                                                </div>
                                                            </div>

                                                            <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12">
                                                                <div className="form-group form-border">
                                                                    <label className="lableTitle">Social Media URL</label>
                                                                    <input
                                                                        type="text"
                                                                        maxLength={100}
                                                                        className="form-control rounded"
                                                                        placeholder="Enter your social media url"
                                                                        {...register('socialMediaURL')}
                                                                    />
                                                                </div>
                                                            </div>

                                                            <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12">
                                                                <div className="form-group form-border">
                                                                    <label className="lableTitle">Business's Category<span style={{ color: 'red' }}>*</span></label>
                                                                    <div className="selects">
                                                                        <Select<BusinessType>
                                                                            placeholder="Select Category"
                                                                            options={businessTypeOptions}
                                                                            className={`categories form-control ${errors.businessTypeId ? 'is-invalid' : ''}`}
                                                                            {...register('businessTypeId', { required: !isDraftMode && `Business's Category is required.` })}
                                                                            onChange={(selected) => {
                                                                                if (selected) {
                                                                                    setValue('businessTypeId', selected.value, { shouldValidate: true });
                                                                                }
                                                                            }}
                                                                            value={businessTypeOptions.find(option => option.value === watch('businessTypeId'))}
                                                                            menuPortalTarget={document.body}
                                                                        />
                                                                        {renderError(errors.businessTypeId)}
                                                                    </div>
                                                                </div>
                                                            </div>

                                                            <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12">
                                                                <div className="form-group form-border">
                                                                    <label className="lableTitle">Keywords<BsPatchQuestionFill className="lableTip" data-bs-toggle="tooltip" data-bs-title="Maximum 10 keywords related with business" /></label>
                                                                    <input
                                                                        type="text"
                                                                        maxLength={200}
                                                                        className="form-control rounded"
                                                                        placeholder="Type keywords by comma's"
                                                                        {...register('keywords')}
                                                                    />
                                                                </div>
                                                            </div>

                                                            <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12">
                                                                <div className="form-group form-border">
                                                                    <label className="lableTitle">Meta Title<BsPatchQuestionFill className="lableTip" data-bs-toggle="tooltip" data-bs-title="Maximum 10 keywords related with business" /></label>
                                                                    <input
                                                                        type="text"
                                                                        maxLength={200}
                                                                        className="form-control rounded"
                                                                        placeholder="Type Meta Title"
                                                                        {...register('metaTitle')}
                                                                    />
                                                                </div>
                                                            </div>

                                                            <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12">
                                                                <div className="form-group form-border">
                                                                    <label className="lableTitle">Meta Description<BsPatchQuestionFill className="lableTip" data-bs-toggle="tooltip" data-bs-title="Maximum 10 keywords related with business" /></label>
                                                                    <input
                                                                        type="text"
                                                                        maxLength={200}
                                                                        className="form-control rounded"
                                                                        placeholder="Type Meta Description"
                                                                        {...register('metaDescription')}
                                                                    />
                                                                </div>
                                                            </div>

                                                            <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12">
                                                                <div className="form-group form-border">
                                                                    <label className="lableTitle">Meta Keyword<BsPatchQuestionFill className="lableTip" data-bs-toggle="tooltip" data-bs-title="Maximum 10 keywords related with business" /></label>
                                                                    <input
                                                                        type="text"
                                                                        maxLength={200}
                                                                        className="form-control rounded"
                                                                        placeholder="Type Meta Keyword"
                                                                        {...register('metaKeyword')}
                                                                    />
                                                                </div>
                                                            </div>

                                                            <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12">
                                                                <div className="form-group form-border">
                                                                    <label className="lableTitle">Description<span style={{ color: 'red' }}>*</span></label>
                                                                    <textarea
                                                                        className={`form-control rounded ht-150 ${errors.about ? 'is-invalid' : ''}`}
                                                                        maxLength={1500}
                                                                        placeholder="Describe your business"
                                                                        {...register('about', {
                                                                            required: !isDraftMode && 'Description is required.',
                                                                            minLength: {
                                                                                value: 50,
                                                                                message: 'Description should be at least 50 characters.'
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

                                        {/* <div className="row align-items-start g-4 mb-lg-5 mb-4">
                                            <div className="col-xl-12 col-lg-12 col-md-12">
                                                <div className="card rounded-3 shadow-sm">
                                                    <div className="card-header py-4 px-4">
                                                        <h4 className="fs-5 fw-medium"><BsGeoAlt className="text-primary me-2" />Add Location</h4>
                                                    </div>
                                                    <div className="card-body">
                                                        <div className="row">
                                                            <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12">
                                                                <div className="form-group form-border">
                                                                    <label className="lableTitle">Address<span style={{ color: 'red' }}>*</span></label>
                                                                    <input
                                                                        type="text"
                                                                        maxLength={200}
                                                                        className={`form-control rounded ${errors.businessAddressReq?.address ? 'is-invalid' : ''}`}
                                                                        placeholder="202 Near houset market"
                                                                        {...register('businessAddressReq.address', { required: !isDraftMode && 'Address is required.' })}
                                                                    />
                                                                    {renderError(errors.businessAddressReq?.address)}
                                                                </div>
                                                            </div>

                                                            <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12">
                                                                <div className="form-group form-border">
                                                                    <label className="lableTitle">City<span style={{ color: 'red' }}>*</span></label>
                                                                    <div className="selects">
                                                                        <Select
                                                                            options={cityOptions}
                                                                            placeholder="Select City"
                                                                            className={`location form-control ${errors.businessAddressReq?.city ? 'is-invalid' : ''}`}
                                                                            {...register('businessAddressReq.city', { required: !isDraftMode && 'City is required.' })}
                                                                            onChange={(selected) => {
                                                                                if (selected) {
                                                                                    setValue('businessAddressReq.city', selected.label, { shouldValidate: true });
                                                                                }
                                                                            }}
                                                                            value={cityOptions.find(option => option.label === watch('businessAddressReq.city'))}
                                                                            menuPortalTarget={document.body}
                                                                        />
                                                                        {renderError(errors.businessAddressReq?.city)}
                                                                    </div>
                                                                </div>
                                                            </div>

                                                            <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12">
                                                                <div className="form-group form-border">
                                                                    <label className="lableTitle">State<span style={{ color: 'red' }}>*</span></label>
                                                                    <div className="selects">
                                                                        <Select
                                                                            options={stateOptions}
                                                                            placeholder="Select State"
                                                                            className={`location form-control ${errors.businessAddressReq?.stateId ? 'is-invalid' : ''}`}
                                                                            {...register('businessAddressReq.stateId', { required: !isDraftMode && 'State is required.' })}
                                                                            onChange={(selected) => {
                                                                                if (selected) {
                                                                                    setValue('businessAddressReq.stateId', selected.value, { shouldValidate: true });
                                                                                }
                                                                            }}
                                                                            value={stateOptions.find(option => option.value === watch('businessAddressReq.stateId'))}
                                                                            menuPortalTarget={document.body}
                                                                        />
                                                                        {renderError(errors.businessAddressReq?.stateId)}
                                                                    </div>
                                                                </div>
                                                            </div>

                                                            <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12">
                                                                <div className="form-group form-border">
                                                                    <label className="lableTitle">Country<span style={{ color: 'red' }}>*</span></label>
                                                                    <div className="selects">
                                                                        <Select
                                                                            options={countryOptions}
                                                                            placeholder="Select Country"
                                                                            className={`location form-control ${errors.businessAddressReq?.countryId ? 'is-invalid' : ''}`}
                                                                            {...register('businessAddressReq.countryId', { required: !isDraftMode && 'Country is required.' })}
                                                                            onChange={(selected) => {
                                                                                if (selected) {
                                                                                    setValue('businessAddressReq.countryId', selected.value, { shouldValidate: true });
                                                                                }
                                                                            }}
                                                                            value={countryOptions.find(option => option.value === watch('businessAddressReq.countryId'))}
                                                                            menuPortalTarget={document.body}
                                                                        />
                                                                        {renderError(errors.businessAddressReq?.countryId)}
                                                                    </div>
                                                                </div>
                                                            </div>

                                                            <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12">
                                                                <div className="form-group form-border">
                                                                    <label className="lableTitle">Zip Code<span style={{ color: 'red' }}>*</span></label>
                                                                    <input
                                                                        type="text"
                                                                        maxLength={6}
                                                                        className={`form-control rounded ${errors.businessAddressReq?.zipcode ? 'is-invalid' : ''}`}
                                                                        placeholder="Zip Code"
                                                                        {...register('businessAddressReq.zipcode', {
                                                                            required: !isDraftMode && 'Zip code is required.',
                                                                            pattern: {
                                                                                value: /^[0-9]+$/,
                                                                                message: 'Zip code should contain only numbers.',
                                                                            },
                                                                            min: {
                                                                                value: 100000,
                                                                                message: 'Zip code must be at least 6 digits.',
                                                                            },
                                                                            max: {
                                                                                value: 999999,
                                                                                message: 'Zip code cannot exceed 6 digits.',
                                                                            },
                                                                        })}
                                                                    />

                                                                    {renderError(errors.businessAddressReq?.zipcode)}
                                                                </div>
                                                            </div>

                                                            <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12">
                                                                <div className="form-group form-border">
                                                                    <label className="lableTitle">Longitude</label>
                                                                    <input
                                                                        type="number"
                                                                        step="any"
                                                                        className={`form-control rounded ${errors.businessAddressReq?.longitude ? 'is-invalid' : ''}`}
                                                                        placeholder="Longitude"
                                                                        {...register('businessAddressReq.longitude', {
                                                                            required: !isDraftMode && 'Longitude is required.',
                                                                            valueAsNumber: true
                                                                        })}
                                                                    />
                                                                    {renderError(errors.businessAddressReq?.longitude)}
                                                                </div>
                                                            </div>

                                                            <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12">
                                                                <div className="form-group form-border">
                                                                    <label className="lableTitle">Latitude</label>
                                                                    <input
                                                                        type="number"
                                                                        step="any"
                                                                        className={`form-control rounded ${errors.businessAddressReq?.latitude ? 'is-invalid' : ''}`}
                                                                        placeholder="Latitude"
                                                                        {...register('businessAddressReq.latitude', {
                                                                            required: !isDraftMode && 'Latitude is required.',
                                                                            valueAsNumber: true
                                                                        })}
                                                                    />
                                                                    {renderError(errors.businessAddressReq?.latitude)}
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div> */}

                                        <div className="row align-items-start g-4 mb-lg-5 mb-4">
                                            <div className="col-xl-12 col-lg-12 col-md-12">
                                                <div className="card rounded-3 shadow-sm">
                                                    <div className="card-header py-4 px-4 d-flex justify-content-between align-items-center">
                                                        <h4 className="fs-5 fw-medium mb-0">
                                                            <BsGeoAlt className="text-primary me-2" />Add Location
                                                        </h4>
                                                        <button
                                                            type="button"
                                                            className="btn btn-outline-primary btn-sm"
                                                            onClick={() => setShowMap(!showMap)}
                                                        >
                                                            {showMap ? 'Hide Map' : 'Select on Map'}
                                                        </button>
                                                    </div>

                                                    <div className="card-body">
                                                        {/* Map Section */}
                                                        {showMap && (
                                                            <div className="row mb-4">
                                                                <div className="col-12">
                                                                    <div className="border rounded p-2">
                                                                        <MapProvider>
                                                                            <MapComponent
                                                                                markers={[]}
                                                                                mapHeight="400px"
                                                                                onLocationSelect={handleMapLocationSelect}
                                                                            />
                                                                        </MapProvider>
                                                                        <small className="text-muted d-block mt-2">
                                                                            Click on the map to select your location. Address fields will be auto-filled.
                                                                        </small>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        )}

                                                        {/* Selected Location Display */}
                                                        {selectedMapLocation && (
                                                            <div className="row mb-3">
                                                                <div className="col-12">
                                                                    <div className="alert alert-info d-flex align-items-center">
                                                                        <BsGeoAlt className="me-2" />
                                                                        <div>
                                                                            <strong>Selected Location:</strong><br />
                                                                            <small>{selectedMapLocation.address}</small><br />
                                                                            <small className="text-muted">
                                                                                Lat: {selectedMapLocation.lat.toFixed(6)}, Lng: {selectedMapLocation.lng.toFixed(6)}
                                                                            </small>
                                                                        </div>
                                                                        <button
                                                                            type="button"
                                                                            className="btn btn-sm btn-outline-secondary ms-auto"
                                                                            onClick={() => {
                                                                                setSelectedMapLocation(null);
                                                                                setValue('businessAddressReq.address', '');
                                                                                setValue('businessAddressReq.latitude', 0);
                                                                                setValue('businessAddressReq.longitude', 0);
                                                                            }}
                                                                        >
                                                                            Clear
                                                                        </button>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        )}

                                                        {/* Address Fields */}
                                                        <div className="row">
                                                            <div className="col-xl-12">
                                                                <div className="form-group form-border">
                                                                    <label className="lableTitle">
                                                                        Address<span style={{ color: 'red' }}>*</span>
                                                                        <small className="text-muted ms-2">(Select on Map to auto-fill)</small>
                                                                    </label>
                                                                    <input
                                                                        type="text"
                                                                        maxLength={200}
                                                                        className={`form-control rounded ${errors.businessAddressReq?.address ? 'is-invalid' : ''}`}
                                                                        placeholder="202 Near house market or Select on Map"
                                                                        {...register('businessAddressReq.address', {
                                                                            required: !isDraftMode && 'Address is required.'
                                                                        })}
                                                                    />
                                                                    {renderError(errors.businessAddressReq?.address)}
                                                                </div>
                                                            </div>

                                                            {/* City */}
                                                            <div className="col-xl-6">
                                                                <div className="form-group form-border">
                                                                    <label className="lableTitle">City<span style={{ color: 'red' }}>*</span></label>
                                                                    <div className="selects">
                                                                        <Select
                                                                            options={cityOptions}
                                                                            placeholder="Select City"
                                                                            className={`location form-control ${errors.businessAddressReq?.city ? 'is-invalid' : ''}`}
                                                                            {...register('businessAddressReq.city', { required: !isDraftMode && 'City is required.' })}
                                                                            onChange={(selected) => {
                                                                                if (selected) setValue('businessAddressReq.city', selected.label, { shouldValidate: true });
                                                                            }}
                                                                            value={cityOptions.find(option => option.label === watch('businessAddressReq.city'))}
                                                                            menuPortalTarget={document.body}
                                                                        />
                                                                        {renderError(errors.businessAddressReq?.city)}
                                                                    </div>
                                                                </div>
                                                            </div>

                                                            {/* State */}
                                                            <div className="col-xl-6">
                                                                <div className="form-group form-border">
                                                                    <label className="lableTitle">State<span style={{ color: 'red' }}>*</span></label>
                                                                    <div className="selects">
                                                                        <Select
                                                                            options={stateOptions}
                                                                            placeholder="Select State"
                                                                            className={`location form-control ${errors.businessAddressReq?.stateId ? 'is-invalid' : ''}`}
                                                                            {...register('businessAddressReq.stateId', { required: !isDraftMode && 'State is required.' })}
                                                                            onChange={(selected) => {
                                                                                if (selected) setValue('businessAddressReq.stateId', selected.value, { shouldValidate: true });
                                                                            }}
                                                                            value={stateOptions.find(option => option.value === watch('businessAddressReq.stateId'))}
                                                                            menuPortalTarget={document.body}
                                                                        />
                                                                        {renderError(errors.businessAddressReq?.stateId)}
                                                                    </div>
                                                                </div>
                                                            </div>

                                                            {/* Country */}
                                                            <div className="col-xl-6">
                                                                <div className="form-group form-border">
                                                                    <label className="lableTitle">Country<span style={{ color: 'red' }}>*</span></label>
                                                                    <div className="selects">
                                                                        <Select
                                                                            options={countryOptions}
                                                                            placeholder="Select Country"
                                                                            className={`location form-control ${errors.businessAddressReq?.countryId ? 'is-invalid' : ''}`}
                                                                            {...register('businessAddressReq.countryId', { required: !isDraftMode && 'Country is required.' })}
                                                                            onChange={(selected) => {
                                                                                if (selected) setValue('businessAddressReq.countryId', selected.value, { shouldValidate: true });
                                                                            }}
                                                                            value={countryOptions.find(option => option.value === watch('businessAddressReq.countryId'))}
                                                                            menuPortalTarget={document.body}
                                                                        />
                                                                        {renderError(errors.businessAddressReq?.countryId)}
                                                                    </div>
                                                                </div>
                                                            </div>

                                                            {/* Zip */}
                                                            <div className="col-xl-6">
                                                                <div className="form-group form-border">
                                                                    <label className="lableTitle">Zip Code<span style={{ color: 'red' }}>*</span></label>
                                                                    <input
                                                                        type="text"
                                                                        maxLength={6}
                                                                        className={`form-control rounded ${errors.businessAddressReq?.zipcode ? 'is-invalid' : ''}`}
                                                                        placeholder="Zip Code"
                                                                        {...register('businessAddressReq.zipcode', {
                                                                            required: !isDraftMode && 'Zip code is required.',
                                                                            pattern: { value: /^[0-9]+$/, message: 'Zip code should contain only numbers.' },
                                                                            min: { value: 100000, message: 'Zip code must be at least 6 digits.' },
                                                                            max: { value: 999999, message: 'Zip code cannot exceed 6 digits.' },
                                                                        })}
                                                                    />
                                                                    {renderError(errors.businessAddressReq?.zipcode)}
                                                                </div>
                                                            </div>

                                                            {/* Hidden Lat/Lng (auto-populated) */}
                                                            <input
                                                                type="hidden"
                                                                {...register('businessAddressReq.latitude', {
                                                                    required: !isDraftMode && 'Latitude is required.',
                                                                    valueAsNumber: true,
                                                                })}
                                                            />
                                                            <input
                                                                type="hidden"
                                                                {...register('businessAddressReq.longitude', {
                                                                    required: !isDraftMode && 'Longitude is required.',
                                                                    valueAsNumber: true,
                                                                })}
                                                            />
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
                                                        initialLogo={logoImageUrl}
                                                        initialBackground={backgroundImage}
                                                        initialGallery={galleryImage}
                                                        onLogoUpload={(file) => setValue('logoImageUrl', file)}
                                                        onBackgroundUpload={(file) => setValue('backgroundImage', file)}
                                                        onGalleryUpload={(files) => setValue('galleryImage', files)}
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
                                                            {days.map(day => (
                                                                <div className="form-group form-border" key={day}>
                                                                    <div className="row align-items-center g-3">
                                                                        <label className="lableTitle col-lg-2 col-md-2">{day}</label>
                                                                        <div className="col-lg-5 col-md-5">
                                                                            <Select
                                                                                className="openingtime chosen-select border"
                                                                                options={timeOptions}
                                                                                placeholder="Opening Time"
                                                                                isDisabled={is24x7}
                                                                                onChange={(selected) => {
                                                                                    const currentHours = [...watch('workingHoursReq')];
                                                                                    const index = currentHours.findIndex(h => h.day === day);

                                                                                    if (index !== -1) {
                                                                                        currentHours[index] = {
                                                                                            ...currentHours[index],
                                                                                            openingTime: selected?.value || ''
                                                                                        };
                                                                                    } else {
                                                                                        currentHours.push({
                                                                                            day,
                                                                                            openingTime: selected?.value || '',
                                                                                            closingTime: ''
                                                                                        });
                                                                                    }

                                                                                    setValue('workingHoursReq', currentHours);
                                                                                }}
                                                                                value={timeOptions.find(option =>
                                                                                    option.value === watch('workingHoursReq')?.find(h => h.day === day)?.openingTime
                                                                                )}
                                                                                menuPortalTarget={document.body}
                                                                            />
                                                                        </div>
                                                                        <div className="col-lg-5 col-md-5">
                                                                            <Select
                                                                                className="closingtime chosen-select border"
                                                                                options={timeOptions}
                                                                                placeholder="Closing Time"
                                                                                isDisabled={is24x7}
                                                                                onChange={(selected) => {
                                                                                    const currentHours = [...watch('workingHoursReq')];
                                                                                    const index = currentHours.findIndex(h => h.day === day);

                                                                                    if (index !== -1) {
                                                                                        currentHours[index] = {
                                                                                            ...currentHours[index],
                                                                                            closingTime: selected?.value || ''
                                                                                        };
                                                                                    } else {
                                                                                        currentHours.push({
                                                                                            day,
                                                                                            openingTime: '',
                                                                                            closingTime: selected?.value || ''
                                                                                        });
                                                                                    }
                                                                                    setValue('workingHoursReq', currentHours);
                                                                                }}
                                                                                value={timeOptions.find(option =>
                                                                                    option.value === watch('workingHoursReq')?.find(h => h.day === day)?.closingTime
                                                                                )}
                                                                                menuPortalTarget={document.body}
                                                                            />
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            ))}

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
                                                        <h4 className="fs-5 fw-medium">
                                                            <BsFeather className="text-primary me-2" />
                                                            Features
                                                        </h4>
                                                    </div>
                                                    <div className="card-body">
                                                        <div className="amenitiesFeatures">
                                                            <ul className="p-0 row align-items-start justify-content-start g-4">
                                                                {featureOptions.map((feature, index) => {
                                                                    const selectedFeatures = watch('featuresId') || [];
                                                                    const isChecked = selectedFeatures.includes(feature.value);

                                                                    return (
                                                                        <li key={feature.value} className="col-xl-4 col-lg-4 col-md-4 col-sm-6">
                                                                            <div className="form-check">
                                                                                <input
                                                                                    id={`feature_${index}`}
                                                                                    className="form-check-input"
                                                                                    type="checkbox"
                                                                                    value={feature.value}
                                                                                    checked={isChecked}
                                                                                    onChange={(e) => {
                                                                                        const updated = e.target.checked
                                                                                            ? [...selectedFeatures, feature.value]
                                                                                            : selectedFeatures.filter((id) => id !== feature.value);

                                                                                        setValue('featuresId', updated, { shouldValidate: true });
                                                                                    }}
                                                                                />
                                                                                <label htmlFor={`feature_${index}`} className="form-check-label">
                                                                                    {feature.label}
                                                                                </label>
                                                                            </div>
                                                                        </li>
                                                                    );
                                                                })}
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
                                                            <div className="col-xl-6 col-lg-6 col-md-6 col-sm-12">
                                                                <div className="form-group form-border">
                                                                    <label className="lableTitle">Item Name</label>
                                                                    <input
                                                                        type="text"
                                                                        className="form-control rounded"
                                                                        placeholder="Item Name"
                                                                        name="itemName"
                                                                        value={currentMenuItem.itemName}
                                                                        onChange={handleMenuChange}
                                                                    />
                                                                </div>
                                                            </div>
                                                            <div className="col-xl-6 col-lg-6 col-md-6 col-sm-12">
                                                                <ImageUploadField
                                                                    id="menuItemImage"
                                                                    label="Menu Item Image"
                                                                    value={currentMenuItem.menuImage || ''}
                                                                    onChange={(image) => setCurrentMenuItem(prev => ({ ...prev, menuImage: image }))}
                                                                />
                                                            </div>

                                                            <div className="col-xl-6 col-lg-6 col-md-6 col-sm-12">
                                                                <div className="form-group form-border">
                                                                    <label className="lableTitle">
                                                                        Choose Category
                                                                        <BsPatchQuestionFill
                                                                            className="lableTip"
                                                                            data-bs-toggle="tooltip"
                                                                            data-bs-title="Choose your Item Category"
                                                                        />
                                                                    </label>
                                                                    <div className="selects">
                                                                        <Select<MenuType>
                                                                            className="categories form-control"
                                                                            options={menuCategoryOptions}
                                                                            placeholder="All Categories"
                                                                            menuPortalTarget={document.body}
                                                                            value={menuCategoryOptions.find(
                                                                                (option) => option.value === currentMenuItem.categoryId
                                                                            )}
                                                                            onChange={(selected) => {
                                                                                if (selected) {
                                                                                    handleMenuCategoryChange(selected);
                                                                                }
                                                                            }}
                                                                        />
                                                                    </div>
                                                                </div>
                                                            </div>



                                                            <div className="col-xl-6 col-lg-6 col-md-6 col-sm-12">
                                                                <div className="form-group form-border">
                                                                    <label className="lableTitle">Item Price</label>
                                                                    <input
                                                                        type="number"
                                                                        min="0"
                                                                        step="0.01"
                                                                        className="form-control rounded"
                                                                        placeholder="Price"
                                                                        name="itemPrice"
                                                                        value={currentMenuItem.itemPrice || ''}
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
                                                                            disabled={!currentMenuItem.categoryId || !currentMenuItem.itemName || currentMenuItem.itemPrice <= 0}
                                                                        >
                                                                            <BsPlusCircle className="me-1" />Add Item
                                                                        </button>
                                                                    </div>
                                                                </div>
                                                            </div>

                                                            {menuFields.length > 0 && (
                                                                <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12 mt-4">
                                                                    <h6>Added Menu Items:</h6>
                                                                    <div className="table-responsive">
                                                                        <table className="table table-striped">
                                                                            <thead>
                                                                                <tr>
                                                                                    <th>Item Image</th>
                                                                                    <th>Item Name</th>
                                                                                    <th>Category</th>
                                                                                    <th>Price</th>
                                                                                    <th>Action</th>
                                                                                </tr>
                                                                            </thead>
                                                                            <tbody>
                                                                                {menuFields.map((item, index) => (
                                                                                    <tr key={item.id}>
                                                                                        <td>
                                                                                            {item.menuImage && (
                                                                                                <img
                                                                                                    src={item.menuImage}
                                                                                                    alt={item.itemName}
                                                                                                    className="img-thumbnail"
                                                                                                    style={{ maxWidth: '50px', maxHeight: '50px' }}
                                                                                                />
                                                                                            )}
                                                                                        </td>
                                                                                        <td>{item.itemName}</td>
                                                                                        <td>{menuCategoryOptions.find(m => m.value === item.categoryId)?.label}</td>
                                                                                        <td>₹{item.itemPrice.toFixed(2)}</td>
                                                                                        <td>
                                                                                            <button
                                                                                                type="button"
                                                                                                className="btn btn-sm btn-outline-danger"
                                                                                                onClick={() => removeMenu(index)}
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
                                                            <div className="form-check mb-4 ps-5">
                                                                <input
                                                                    id="t24"
                                                                    className="form-check-input"
                                                                    type="checkbox"
                                                                    {...register('isCoupon')}
                                                                />
                                                                <label htmlFor="t24" className="form-check-label text-dark">Add Coupons/Offers</label>
                                                            </div>
                                                        </div>

                                                        {watch('isCoupon') && (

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
                                                                    <ImageUploadField
                                                                        id="couponImage"
                                                                        label="Coupon Image"
                                                                        value={currentCoupon.couponImage || ''}
                                                                        onChange={(image) => setCurrentCoupon(prev => ({ ...prev, couponImage: image }))}
                                                                    />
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
                                                                        <label className="lableTitle">
                                                                            Applicable Categories (Leave empty for all)
                                                                        </label>
                                                                        <Select<MenuType, true>
                                                                            isMulti
                                                                            options={menuCategoryOptions}
                                                                            className="categories form-control"
                                                                            placeholder="Select categories"
                                                                            menuPortalTarget={document.body}
                                                                            value={menuCategoryOptions.filter(option =>
                                                                                currentCoupon.applicableCategories?.includes(option.value)
                                                                            )}
                                                                            onChange={(selectedOptions) => {
                                                                                const selectedValues = (selectedOptions as MenuType[]).map(option => option.value);
                                                                                handleCouponCategoryChange(selectedValues);
                                                                            }}
                                                                        />
                                                                    </div>
                                                                </div>


                                                                {/* <div className="col-xl-6 col-lg-6 col-md-6 col-sm-12">
                                                                <div className="form-group form-border">
                                                                    <label className="lableTitle">Applicable Items (Leave empty for all in selected categories)</label>
                                                                    <Select
                                                                        isMulti
                                                                        options={menuFields.map(item => ({ value: item.itemName, label: item.itemName }))}
                                                                        className="items form-control"
                                                                        placeholder="Select specific items"
                                                                        value={menuFields
                                                                            .filter(item => currentCoupon.applicableItems?.includes(item.itemName))
                                                                            .map(item => ({ value: item.itemName, label: item.itemName }))}
                                                                        onChange={handleCouponItemChange}
                                                                    />
                                                                </div>
                                                            </div> */}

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
                                                                                        <th>Image</th>
                                                                                        <th>Code</th>
                                                                                        <th>Discount</th>
                                                                                        <th>Valid Dates</th>
                                                                                        <th>Min Order</th>
                                                                                        {/* <th>Applicability</th> */}
                                                                                        <th>Action</th>
                                                                                    </tr>
                                                                                </thead>
                                                                                <tbody>
                                                                                    {couponFields.map((coupon, index) => (
                                                                                        <tr key={coupon.id}>
                                                                                            <td>
                                                                                                {coupon.couponImage && (
                                                                                                    <img
                                                                                                        src={coupon.couponImage}
                                                                                                        alt={coupon.code}
                                                                                                        className="img-thumbnail"
                                                                                                        style={{ maxWidth: '50px', maxHeight: '50px' }}
                                                                                                    />
                                                                                                )}
                                                                                            </td>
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
                                                                                            {/* <td>
                                                                                            {(coupon.applicableItems || []).length > 0 ? (
                                                                                                <span className="text-muted small d-block">
                                                                                                    {(coupon.applicableItems || []).length} specific items
                                                                                                </span>
                                                                                            ) : coupon.applicableCategories?.length ? (
                                                                                                <span className="text-muted small d-block">
                                                                                                    {coupon.applicableCategories.length} categories
                                                                                                </span>
                                                                                            ) : (
                                                                                                <span>All items</span>
                                                                                            )}
                                                                                        </td> */}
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

                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="row align-items-start g-4 mb-lg-5 mb-4">
                                            <div className="col-xl-12 col-lg-12 col-md-12 d-flex justify-content-between">

                                                {/* Back Button */}
                                                <button
                                                    type="button"
                                                    onClick={() => router.push('/bussiness-list')}
                                                    className="btn btn-outline-secondary rounded-pill fw-medium"
                                                >
                                                    <BsArrowLeftCircle className="me-2" /> Back
                                                </button>

                                                {/* Save & Submit Buttons */}
                                                <div className="d-flex gap-3">
                                                    <button
                                                        type="button"
                                                        onClick={onDraftClick}
                                                        className="btn btn-outline-primary rounded-pill fw-medium"
                                                        disabled={submitting}
                                                    >
                                                        {submitting ? 'Saving...' : 'Save as Draft'}
                                                    </button>

                                                    <button
                                                        type="button"
                                                        onClick={onApprovalClick}
                                                        className="btn btn-primary rounded-pill fw-medium"
                                                        disabled={submitting}
                                                    >
                                                        {submitting ? 'Submitting...' : 'Submit For Approval'}
                                                        {!submitting && <BsArrowRightCircle className="ms-2" />}
                                                    </button>
                                                </div>

                                            </div>
                                        </div>


                                    </form>

                                    <div className="row align-items-start g-4">
                                        <div className="col-xl-12 col-lg-12 col-md-12">
                                            <p className="text-muted m-0">© {new Date().getFullYear()} Chugcart. Develop with <FaHeart className="ms-1 text-danger"></FaHeart> By <Link href="https://shreethemes.in/" target="_blank">Shreethemes</Link></p>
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

