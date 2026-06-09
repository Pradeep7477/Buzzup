'use client'
import React, { useState, ChangeEvent, useEffect, useRef } from 'react'
import Link from 'next/link'
import dynamic from 'next/dynamic'
import { useForm, FieldError, FieldErrorsImpl, Merge, FieldValues, useFieldArray, Controller } from 'react-hook-form'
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
    businessStatus: string;
    metaTitle: string;
    metaDescription: string;
    metaKeyword: string;
    isClaimed: boolean;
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
    const [changeRequestMode, setChangeRequestMode] = useState(false);
    const [businessId, setBusinessId] = useState<string | null>(null);

    useEffect(() => {
        const id = searchParams.get("id");
        const mode = searchParams.get("mode");

        if (id) setBusinessId(id);

        if (mode === "request-update") {
            setChangeRequestMode(true);
        } else {
            setChangeRequestMode(false);
        }
    }, [searchParams]); // run when searchParams changes


    const [featureOptions, setFeatureOptions] = useState<Feature[]>([]);
    const [businessTypeOptions, setBusinessTypeOptions] = useState<BusinessType[]>([]);
    const [menuCategoryOptions, setmenuCategoryOptions] = useState<MenuType[]>([]);
    const [isEditMode, setIsEditMode] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [showMap, setShowMap] = useState(true);
    const [userDetails, setUserDetails] = useState<any>(null);

    useEffect(() => {
        const storedDetails = localStorage.getItem('UserDetails');
        if (storedDetails) {
            setUserDetails(JSON.parse(storedDetails));
        }
    }, []);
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
            businessStatus: '',
            metaTitle: '',
            metaDescription: '',
            metaKeyword: '',
            isClaimed: userDetails?.roleName === 'Admin' ? false : true,
        }
    });

    // Watch image fields
    const logoImageUrl = watch('logoImageUrl');
    const backgroundImage = watch('backgroundImage');
    const galleryImage = watch('galleryImage');





    const { fields: menuFields, append: appendMenu, remove: removeMenu } = useFieldArray({
        control,
        name: "menuItemsReq"
    });


    const [loadingAction, setLoadingAction] = useState<
        'draft' | 'approval' | 'requestChange' | null
    >(null);
    const [successMessage, setSuccessMessage] = useState('');
    const [errorMessage, setErrorMessage] = useState('');
    const [currentMenuItem, setCurrentMenuItem] = useState<MenuItem>({
        categoryId: '',
        itemName: '',
        itemPrice: 0,
        menuImage: ''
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

                if (businessId && typeof businessId === 'string') {
                    setBusinessId(businessId);
                    setIsEditMode(true);

                    // Fetch business details
                    const response = await adminServices.getBusinessDetailsById(businessId);
                    if (response) {
                        const business = response;

                        // Map API response to form values
                        const formValues: Partial<FormData> = {
                            name: business.name,
                            businessTypeId: business.businessTypeId,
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
                            })) : [],
                            businessStatus: business.businessStatusId,
                            metaTitle: business.metaTitle,
                            metaDescription: business.metaDescription,
                            metaKeyword: business.metaKeyword,
                            isClaimed: business.isClaimed,
                        };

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
    }, [businessId, reset]);

    const BUSINESS_STATUS = {
        DRAFT: '688c97065b2b885e6c987251',
        PENDING_APPROVAL: '688c971d5b2b885e6c987252',
        APPROVE: '688c97355b2b885e6c987253',
    };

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
            setValue('businessAddressReq.address', result.formatted_address, { shouldValidate: true });
            setValue('businessAddressReq.latitude', location.lat(), { shouldValidate: true });
            setValue('businessAddressReq.longitude', location.lng(), { shouldValidate: true });

            // ---- Dynamic City ----
            if (city) {
                let cityOption = cityOptions.find(
                    opt => opt.label.toLowerCase() === city.toLowerCase()
                );

                if (!cityOption) {
                    cityOption = { value: city, label: city };
                    setCityOptions(prev => [...prev, cityOption!]); // safe because we just created it
                }

                setValue('businessAddressReq.city', cityOption.value, { shouldValidate: true });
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

                setValue('businessAddressReq.stateId', stateOption.value, { shouldValidate: true });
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

                setValue('businessAddressReq.countryId', countryOption.value, { shouldValidate: true });
            }

            // ---- Zipcode ----
            if (zipcode) {
                setValue('businessAddressReq.zipcode', zipcode, { shouldValidate: true });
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
            setLoadingAction('draft');
            setSuccessMessage('');
            setErrorMessage('');

            // Trim whitespace from all fields
            let addressReq = {
                address: (data.businessAddressReq?.address || '').trim(),
                city: (data.businessAddressReq?.city || '').trim(),
                stateId: (data.businessAddressReq?.stateId || '').trim(),
                countryId: (data.businessAddressReq?.countryId || '').trim(),
                zipcode: (data.businessAddressReq?.zipcode || '').trim(),
                longitude: data.businessAddressReq?.longitude || 0,
                latitude: data.businessAddressReq?.latitude || 0,
            };

            // Trim other form fields
            const trimmedData = {
                ...data,
                name: (data.name || '').trim(),
                firstName: (data.firstName || '').trim(),
                lastName: (data.lastName || '').trim(),
                email: (data.email || '').trim(),
                mobileNumber: (data.mobileNumber || '').trim(),
                secondaryContactNumber: (data.secondaryContactNumber || '').trim(),
                websiteURL: (data.websiteURL || '').trim(),
                socialMediaURL: (data.socialMediaURL || '').trim(),
                about: (data.about || '').trim(),
                metaTitle: (data.metaTitle || '').trim(),
                metaKeyword: (data.metaKeyword || '').trim(),
                metaDescription: (data.metaDescription || '').trim(),
                businessStatus: BUSINESS_STATUS.DRAFT,
                isDraft: true,
                workingHoursReq: data.workingHoursReq || [],
                featuresId: data.featuresId || [],
                galleryImage: data.galleryImage || []
            };

            if (!addressReq.latitude || !addressReq.longitude) {
                const fullAddress = `${addressReq.address}, ${addressReq.city}, ${addressReq.stateId}, ${addressReq.countryId}, ${addressReq.zipcode}`;
                const coords = await getLatLngFromAddress(fullAddress);
                if (coords) {
                    addressReq.latitude = coords.lat;
                    addressReq.longitude = coords.lng;
                }
            }

            let payload;
            let response;

            if (isEditMode && businessId) {
                payload = {
                    ...trimmedData,
                    phoneNumber: trimmedData.mobileNumber,
                    updateBusinessAddressReq: addressReq,
                    updatemenuItemsReq: data.menuItemsReq || [],
                    id: businessId
                };
                response = await adminServices.updateBusiness(payload);
            } else {
                payload = {
                    ...trimmedData,
                    businessAddressReq: addressReq,
                    menuItemsReq: data.menuItemsReq || []
                };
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
            setLoadingAction(null);
        }
    };


    // Updated Final Submit
    const onSubmit = async (data: FormData) => {
        try {
            setLoadingAction('approval');
            setSuccessMessage('');
            setErrorMessage('');

            // Trim whitespace from address fields
            let addressReq = {
                ...data.businessAddressReq,
                address: (data.businessAddressReq?.address || '').trim(),
                city: (data.businessAddressReq?.city || '').trim(),
                stateId: (data.businessAddressReq?.stateId || '').trim(),
                countryId: (data.businessAddressReq?.countryId || '').trim(),
                zipcode: (data.businessAddressReq?.zipcode || '').trim(),
            };

            // Trim other form fields
            const trimmedData = {
                ...data,
                name: (data.name || '').trim(),
                firstName: (data.firstName || '').trim(),
                lastName: (data.lastName || '').trim(),
                email: (data.email || '').trim(),
                mobileNumber: (data.mobileNumber || '').trim(),
                secondaryContactNumber: (data.secondaryContactNumber || '').trim(),
                websiteURL: (data.websiteURL || '').trim(),
                socialMediaURL: (data.socialMediaURL || '').trim(),
                about: (data.about || '').trim(),
                metaTitle: (data.metaTitle || '').trim(),
                metaKeyword: (data.metaKeyword || '').trim(),
                metaDescription: (data.metaDescription || '').trim(),
            };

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
                    ...rest
                } = trimmedData;

                payload = {
                    ...rest,
                    id: businessId,
                    phoneNumber: mobileNumber,
                    updateBusinessAddressReq: addressReq,
                    updaetWorkingHoursReq: workingHoursReq,
                    updatemenuItemsReq: menuItemsReq,
                    isClaimed: userDetails?.roleName === 'Admin' ? false : true,
                    businessStatus: userDetails?.roleName === 'Admin' ? BUSINESS_STATUS.APPROVE : BUSINESS_STATUS.PENDING_APPROVAL,
                };
            } else {
                payload = {
                    ...trimmedData,
                    businessAddressReq: addressReq,
                    isClaimed: userDetails?.roleName === 'Admin' ? false : true,
                    businessStatus: userDetails?.roleName === 'Admin' ? BUSINESS_STATUS.APPROVE : BUSINESS_STATUS.PENDING_APPROVAL,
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
            setLoadingAction(null);
        }
    };

    // Create validation functions with min/max validations
    const validateDraft = (data: FormData): string | null => {
        // Trim data for validation
        const trimmedName = (data.name || '').trim();
        const trimmedFirstName = (data.firstName || '').trim();
        const trimmedLastName = (data.lastName || '').trim();
        const trimmedEmail = (data.email || '').trim();

        if (!trimmedName) return "Business Name is required";
        if (trimmedName.length < 2) return "Business Name must be at least 2 characters";
        if (trimmedName.length > 200) return "Business Name cannot exceed 200 characters";

        if (!trimmedFirstName) return "First Name is required";
        if (trimmedFirstName.length < 2) return "First Name must be at least 2 characters";
        if (trimmedFirstName.length > 100) return "First Name cannot exceed 100 characters";
        if (!/^[A-Za-z\s]+$/.test(trimmedFirstName)) return "First Name can only contain letters and spaces";

        if (!trimmedLastName) return "Last Name is required";
        if (trimmedLastName.length < 2) return "Last Name must be at least 2 character";
        if (trimmedLastName.length > 50) return "Last Name cannot exceed 50 characters";
        if (!/^[A-Za-z\s]+$/.test(trimmedLastName)) return "Last Name can only contain letters and spaces";

        if (!trimmedEmail) return "Email is required";
        if (!/^\S+@\S+\.\S+$/.test(trimmedEmail)) return "Invalid email format";

        if (!data.businessTypeId) return "Business Category is required";

        return null;
    };

    const validateFull = (data: FormData): string | null => {
        const draftError = validateDraft(data);
        if (draftError) return draftError;

        // Trim additional fields
        const trimmedAbout = (data.about || '').trim();
        const trimmedMobile = (data.mobileNumber || '').trim();
        const trimmedSecondary = (data.secondaryContactNumber || '').trim();
        const trimmedWebsite = (data.websiteURL || '').trim();
        const trimmedSocial = (data.socialMediaURL || '').trim();
        const trimmedAddress = (data.businessAddressReq?.address || '').trim();
        const trimmedCity = (data.businessAddressReq?.city || '').trim();
        const trimmedZip = (data.businessAddressReq?.zipcode || '').trim();

        // About validation
        if (!trimmedAbout) return "Description is required";
        if (trimmedAbout.length < 50) return "Description should be at least 50 characters";
        if (trimmedAbout.length > 1500) return "Description cannot exceed 1500 characters";

        // Primary Contact validation
        if (!trimmedMobile) return "Primary Contact Number is required";
        if (!/^[0-9]{10}$/.test(trimmedMobile)) return "Primary contact number must be 10 digits";

        // Secondary Contact validation (optional)
        if (trimmedSecondary && !/^[0-9]{10}$/.test(trimmedSecondary)) {
            return "Secondary contact number must be 10 digits";
        }

        // Website URL validation (optional)
        if (trimmedWebsite && trimmedWebsite.length > 100) {
            return "Website URL cannot exceed 100 characters";
        }
        if (trimmedWebsite && !/^(https?:\/\/)?([\w-]+\.)+[\w-]+(\/[\w- .\/?%&=]*)?$/.test(trimmedWebsite)) {
            return "Invalid Website URL format";
        }

        // Social Media URL validation (optional)
        if (trimmedSocial && trimmedSocial.length > 100) {
            return "Social Media URL cannot exceed 100 characters";
        }

        // Address validation
        if (!trimmedAddress) return "Address is required";
        if (trimmedAddress.length < 5) return "Address must be at least 5 characters";
        if (trimmedAddress.length > 200) return "Address cannot exceed 200 characters";

        if (!trimmedCity) return "City is required";
        if (trimmedCity.length < 2) return "City must be at least 2 characters";
        if (trimmedCity.length > 100) return "City cannot exceed 100 characters";

        if (!data.businessAddressReq?.stateId) return "State is required";
        if (!data.businessAddressReq?.countryId) return "Country is required";

        if (!trimmedZip) return "Zip Code is required";
        if (!/^[0-9]{6}$/.test(trimmedZip)) return "Zip Code must be 6 digits";

        // Working hours validation
        if (!data.workingHoursReq || data.workingHoursReq.length === 0) {
            return "Working hours are required";
        }

        // Meta fields validation (optional)
        if (data.metaTitle && data.metaTitle.trim().length > 200) {
            return "Meta Title cannot exceed 200 characters";
        }
        if (data.metaKeyword && data.metaKeyword.trim().length > 200) {
            return "Meta Keyword cannot exceed 200 characters";
        }
        if (data.metaDescription && data.metaDescription.trim().length > 500) {
            return "Meta Description cannot exceed 500 characters";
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

    const [isDraftMode, setIsDraftMode] = useState(false);
    const onDraftClick = () => {
        setIsDraftMode(true);
        handleSaveDraft();
    };

    const handleSubmitForApproval = handleSubmit(async (data) => {
        const error = validateFull(data);
        if (error) {
            SweetAlertService.error(error);
            return;
        }

        if (changeRequestMode) {
            await SubmitForUpdateRequest(data);
        } else {
            await onSubmit(data);
        }
    });

    const SubmitForUpdateRequest = async (data: FormData) => {
        try {
            setLoadingAction('requestChange');
            setSuccessMessage('');
            setErrorMessage('');

            // Prepare business addresses
            let addressReq = data.businessAddressReq;
            if (!addressReq.latitude || !addressReq.longitude) {
                const fullAddress = `${addressReq.address}, ${addressReq.city}, ${addressReq.stateId}, ${addressReq.countryId}, ${addressReq.zipcode}`;
                const coords = await getLatLngFromAddress(fullAddress);
                if (coords) {
                    addressReq.latitude = coords.lat;
                    addressReq.longitude = coords.lng;
                }
            }

            // Build payload
            const payload = {
                businessId: businessId,
                statusId: '68da611c4b7e7f4da57d16ca',
                businessChangeDto: {
                    name: data.name,
                    about: data.about,
                    businessTypeId: data.businessTypeId,
                    logoImageUrl: data.logoImageUrl,
                    backgroundImage: data.backgroundImage,
                    firstName: data.firstName,
                    lastName: data.lastName,
                    websiteURL: data.websiteURL,
                    socialMediaURL: data.socialMediaURL,
                    featuresId: data.featuresId || [],
                    is24x7: data.is24x7,
                    primaryContactNumber: data.mobileNumber,
                    secondaryContactNumber: data.secondaryContactNumber,
                    galleryImage: data.galleryImage || [],
                    businessAddresses: addressReq,
                    workingHours: data.workingHoursReq || [],
                    menuItems: data.menuItemsReq || [],
                    metaTitle: data.metaTitle,
                    metaDescription: data.metaDescription,
                    metaKeyword: data.metaKeyword,
                },
            };

            // Call API
            console.log('payload', payload);
            const response = await adminServices.UpdateChangesInPublishBusiness(payload);

            if (response?.isSuccessful) {
                SweetAlertService.success({ message: response.messageDetail?.message });
                router.push('/bussiness-list');
            } else {
                setErrorMessage(response?.messageDetail?.message || 'Failed to submit update request');
            }
        } catch (error) {
            console.error('Update Request error:', error);
            setErrorMessage('Failed to submit update request. Please try again.');
        } finally {
            setLoadingAction(null);
        }
    };


    const onApprovalClick = () => {
        setIsDraftMode(false);
        handleSubmitForApproval();
    };

    const onRequestChangeClick = () => {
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
                                                                        className={`form-control rounded ${errors.name ? 'is-invalid' : ''} ${changeRequestMode ? 'bg-light' : ''}`}
                                                                        placeholder="Enter Business Name"
                                                                        readOnly={changeRequestMode}
                                                                        {...register('name', {
                                                                            required: 'Business Name is required.',
                                                                            minLength: {
                                                                                value: 2,
                                                                                message: 'Business Name must be at least 2 characters'
                                                                            },
                                                                            maxLength: {
                                                                                value: 200,
                                                                                message: 'Business Name cannot exceed 200 characters'
                                                                            },
                                                                            validate: (value) => {
                                                                                const trimmed = (value || '').trim();
                                                                                if (trimmed.length < 2) return 'Business Name must be at least 2 characters';
                                                                                return true;
                                                                            }
                                                                        })}
                                                                        onBlur={(e) => {
                                                                            const trimmed = e.target.value.trim();
                                                                            if (trimmed !== e.target.value) {
                                                                                setValue('name', trimmed, { shouldValidate: true });
                                                                            }
                                                                        }}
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
                                                                        className={`form-control rounded ${errors.firstName ? 'is-invalid' : ''} ${changeRequestMode ? 'bg-light' : ''}`}
                                                                        readOnly={changeRequestMode}
                                                                        placeholder="First Name"
                                                                        {...register('firstName', {
                                                                            required: 'First name is required.',
                                                                            minLength: {
                                                                                value: 2,
                                                                                message: 'First Name must be at least 2 characters'
                                                                            },
                                                                            maxLength: {
                                                                                value: 100,
                                                                                message: 'First Name cannot exceed 100 characters'
                                                                            },
                                                                            pattern: {
                                                                                value: /^[A-Za-z\s]+$/,
                                                                                message: 'First Name can only contain letters and spaces'
                                                                            },
                                                                            validate: (value) => {
                                                                                const trimmed = (value || '').trim();
                                                                                if (trimmed.length < 2) return 'First Name must be at least 2 characters';
                                                                                return true;
                                                                            }
                                                                        })}
                                                                        onBlur={(e) => {
                                                                            const trimmed = e.target.value.trim();
                                                                            if (trimmed !== e.target.value) {
                                                                                setValue('firstName', trimmed, { shouldValidate: true });
                                                                            }
                                                                        }}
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
                                                                        className={`form-control rounded ${errors.lastName ? 'is-invalid' : ''} ${changeRequestMode ? 'bg-light' : ''}`}
                                                                        placeholder="Last Name"
                                                                        readOnly={changeRequestMode}
                                                                        {...register('lastName', {
                                                                            required: 'Last name is required.',
                                                                            minLength: {
                                                                                value: 2,
                                                                                message: 'Last Name must be at least 2 character'
                                                                            },
                                                                            maxLength: {
                                                                                value: 50,
                                                                                message: 'Last Name cannot exceed 50 characters'
                                                                            },
                                                                            pattern: {
                                                                                value: /^[A-Za-z\s]+$/,
                                                                                message: 'Last Name can only contain letters and spaces'
                                                                            },
                                                                            validate: (value) => {
                                                                                const trimmed = (value || '').trim();
                                                                                if (trimmed.length < 1) return 'Last Name must be at least 2 character';
                                                                                return true;
                                                                            }
                                                                        })}
                                                                        onBlur={(e) => {
                                                                            const trimmed = e.target.value.trim();
                                                                            if (trimmed !== e.target.value) {
                                                                                setValue('lastName', trimmed, { shouldValidate: true });
                                                                            }
                                                                        }}
                                                                    />
                                                                    {renderError(errors.lastName)}
                                                                </div>
                                                            </div>

                                                            <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12">
                                                                <div className="form-group form-border">
                                                                    <label className="lableTitle">
                                                                        Email<span style={{ color: 'red' }}>*</span>
                                                                    </label>
                                                                    <input
                                                                        type="email"
                                                                        maxLength={100}
                                                                        className={`form-control rounded ${errors.email ? 'is-invalid' : ''} ${changeRequestMode ? 'bg-light' : ''}`}
                                                                        placeholder="Email Address"
                                                                        readOnly={changeRequestMode}
                                                                        {...register('email', {
                                                                            required: 'Email is required.',
                                                                            // minLength: {
                                                                            //     value: 5,
                                                                            //     message: 'Email must be at least 5 characters'
                                                                            // },
                                                                            // maxLength: {
                                                                            //     value: 100,
                                                                            //     message: 'Email cannot exceed 100 characters'
                                                                            // },
                                                                            pattern: {
                                                                                value: /^\S+@\S+\.\S+$/,
                                                                                message: 'Invalid email format.',
                                                                            },
                                                                            validate: (value) => {
                                                                                const trimmed = (value || '').trim();
                                                                                if (trimmed.length < 5) return 'Email must be at least 5 characters';
                                                                                if (!/^\S+@\S+\.\S+$/.test(trimmed)) return 'Invalid email format';
                                                                                return true;
                                                                            }
                                                                        })}
                                                                        onBlur={(e) => {
                                                                            const trimmed = e.target.value.trim();
                                                                            if (trimmed !== e.target.value) {
                                                                                setValue('email', trimmed, { shouldValidate: true });
                                                                            }
                                                                        }}
                                                                    />
                                                                    {renderError(errors.email)}
                                                                </div>
                                                            </div>

                                                            <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12">
                                                                <div className="form-group form-border">
                                                                    <label className="lableTitle">Primary Contact Number<span style={{ color: 'red' }}>*</span></label>
                                                                    <input
                                                                        type="tel"
                                                                        maxLength={10}
                                                                        className={`form-control rounded ${errors.mobileNumber ? 'is-invalid' : ''}`}
                                                                        placeholder="Primary Contact Number"
                                                                        {...register('mobileNumber', {
                                                                            required: 'Primary contact number is required.',
                                                                            pattern: {
                                                                                value: /^[0-9]{10}$/,
                                                                                message: 'Primary contact number must be 10 digits.'
                                                                            },
                                                                            validate: (value) => {
                                                                                const trimmed = (value || '').trim();
                                                                                if (!/^[0-9]{10}$/.test(trimmed)) return 'Primary contact number must be 10 digits';
                                                                                return true;
                                                                            }
                                                                        })}
                                                                        onKeyDown={(e) => {
                                                                            if (
                                                                                ["Backspace", "Delete", "Tab", "ArrowLeft", "ArrowRight"].includes(e.key)
                                                                            ) return;
                                                                            if (!/^[0-9]$/.test(e.key)) e.preventDefault();
                                                                        }}
                                                                        onBlur={(e) => {
                                                                            const trimmed = e.target.value.trim();
                                                                            if (trimmed !== e.target.value) {
                                                                                setValue('mobileNumber', trimmed, { shouldValidate: true });
                                                                            }
                                                                        }}
                                                                    />
                                                                    {renderError(errors.mobileNumber)}
                                                                </div>
                                                            </div>

                                                            <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12">
                                                                <div className="form-group form-border">
                                                                    <label className="lableTitle">Secondary Contact Number</label>
                                                                    <input
                                                                        type="tel"
                                                                        maxLength={10}
                                                                        className={`form-control rounded ${errors.secondaryContactNumber ? 'is-invalid' : ''}`}
                                                                        placeholder="Secondary Contact Number"
                                                                        {...register('secondaryContactNumber', {
                                                                            validate: (value) => {
                                                                                if (!value) return true;
                                                                                const trimmed = value.trim();
                                                                                if (trimmed && !/^[0-9]{10}$/.test(trimmed)) {
                                                                                    return 'Secondary contact number must be 10 digits';
                                                                                }
                                                                                return true;
                                                                            }
                                                                        })}
                                                                        onKeyDown={(e) => {
                                                                            if (
                                                                                ["Backspace", "Delete", "Tab", "ArrowLeft", "ArrowRight"].includes(e.key)
                                                                            ) return;
                                                                            if (!/^[0-9]$/.test(e.key)) e.preventDefault();
                                                                        }}
                                                                        onBlur={(e) => {
                                                                            const trimmed = e.target.value.trim();
                                                                            if (trimmed !== e.target.value) {
                                                                                setValue('secondaryContactNumber', trimmed, { shouldValidate: true });
                                                                            }
                                                                        }}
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
                                                                        className={`form-control rounded ${errors.websiteURL ? 'is-invalid' : ''}`}
                                                                        placeholder="Enter your website url (e.g., https://example.com)"
                                                                        {...register('websiteURL', {
                                                                            validate: (value) => {
                                                                                if (!value) return true;
                                                                                const trimmed = value.trim();
                                                                                if (trimmed.length > 100) return 'Website URL cannot exceed 100 characters';
                                                                                if (trimmed && !/^(https?:\/\/)?([\w-]+\.)+[\w-]+(\/[\w- .\/?%&=]*)?$/.test(trimmed)) {
                                                                                    return 'Invalid Website URL format';
                                                                                }
                                                                                return true;
                                                                            }
                                                                        })}
                                                                        onBlur={(e) => {
                                                                            const trimmed = e.target.value.trim();
                                                                            if (trimmed !== e.target.value) {
                                                                                setValue('websiteURL', trimmed, { shouldValidate: true });
                                                                            }
                                                                        }}
                                                                    />
                                                                    {renderError(errors.websiteURL)}
                                                                </div>
                                                            </div>

                                                            <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12">
                                                                <div className="form-group form-border">
                                                                    <label className="lableTitle">Social Media URL</label>
                                                                    <input
                                                                        type="text"
                                                                        maxLength={100}
                                                                        className={`form-control rounded ${errors.socialMediaURL ? 'is-invalid' : ''}`}
                                                                        placeholder="Enter your social media url (e.g., https://facebook.com/yourpage)"
                                                                        {...register('socialMediaURL', {
                                                                            validate: (value) => {
                                                                                if (!value) return true;
                                                                                const trimmed = value.trim();
                                                                                if (trimmed.length > 100) return 'Social Media URL cannot exceed 100 characters';
                                                                                return true;
                                                                            }
                                                                        })}
                                                                        onBlur={(e) => {
                                                                            const trimmed = e.target.value.trim();
                                                                            if (trimmed !== e.target.value) {
                                                                                setValue('socialMediaURL', trimmed, { shouldValidate: true });
                                                                            }
                                                                        }}
                                                                    />
                                                                    {renderError(errors.socialMediaURL)}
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
                                                                            {...register('businessTypeId', { required: `Business's Category is required.` })}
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
                                                                    <label className="lableTitle">Meta Title</label>
                                                                    <input
                                                                        type="text"
                                                                        maxLength={200}
                                                                        className={`form-control rounded ${errors.metaTitle ? 'is-invalid' : ''}`}
                                                                        placeholder="Type Meta Title"
                                                                        {...register('metaTitle', {
                                                                            validate: (value) => {
                                                                                if (!value) return true;
                                                                                const trimmed = value.trim();
                                                                                if (trimmed.length > 200) return 'Meta Title cannot exceed 200 characters';
                                                                                return true;
                                                                            }
                                                                        })}
                                                                        onBlur={(e) => {
                                                                            const trimmed = e.target.value.trim();
                                                                            if (trimmed !== e.target.value) {
                                                                                setValue('metaTitle', trimmed);
                                                                            }
                                                                        }}
                                                                    />
                                                                    {renderError(errors.metaTitle)}
                                                                </div>
                                                            </div>

                                                            <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12">
                                                                <div className="form-group form-border">
                                                                    <label className="lableTitle">Meta Keyword</label>
                                                                    <input
                                                                        type="text"
                                                                        maxLength={200}
                                                                        className={`form-control rounded ${errors.metaKeyword ? 'is-invalid' : ''}`}
                                                                        placeholder="Type Meta Keyword"
                                                                        {...register('metaKeyword', {
                                                                            validate: (value) => {
                                                                                if (!value) return true;
                                                                                const trimmed = value.trim();
                                                                                if (trimmed.length > 200) return 'Meta Keyword cannot exceed 200 characters';
                                                                                return true;
                                                                            }
                                                                        })}
                                                                        onBlur={(e) => {
                                                                            const trimmed = e.target.value.trim();
                                                                            if (trimmed !== e.target.value) {
                                                                                setValue('metaKeyword', trimmed);
                                                                            }
                                                                        }}
                                                                    />
                                                                    {renderError(errors.metaKeyword)}
                                                                </div>
                                                            </div>

                                                            <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12">
                                                                <div className="form-group form-border">
                                                                    <label className="lableTitle">Meta Description</label>
                                                                    <textarea
                                                                        className={`form-control rounded ${errors.metaDescription ? 'is-invalid' : ''}`}
                                                                        maxLength={500}
                                                                        placeholder="Type Meta Description"
                                                                        {...register('metaDescription', {
                                                                            validate: (value) => {
                                                                                if (!value) return true;
                                                                                const trimmed = value.trim();
                                                                                if (trimmed.length > 500) return 'Meta Description cannot exceed 500 characters';
                                                                                return true;
                                                                            }
                                                                        })}
                                                                        onBlur={(e) => {
                                                                            const trimmed = e.target.value.trim();
                                                                            if (trimmed !== e.target.value) {
                                                                                setValue('metaDescription', trimmed);
                                                                            }
                                                                        }}
                                                                    ></textarea>
                                                                    {renderError(errors.metaDescription)}
                                                                </div>
                                                            </div>

                                                            <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12">
                                                                <div className="form-group form-border">
                                                                    <label className="lableTitle">Description<span style={{ color: 'red' }}>*</span></label>
                                                                    <textarea
                                                                        className={`form-control rounded ht-150 ${errors.about ? 'is-invalid' : ''}`}
                                                                        maxLength={1500}
                                                                        placeholder="Describe your business (minimum 50 characters)"
                                                                        {...register('about', {
                                                                            required: 'Description is required.',
                                                                            minLength: {
                                                                                value: 50,
                                                                                message: 'Description should be at least 50 characters.'
                                                                            },
                                                                            maxLength: {
                                                                                value: 1500,
                                                                                message: 'Description cannot exceed 1500 characters.'
                                                                            },
                                                                            validate: (value) => {
                                                                                const trimmed = (value || '').trim();
                                                                                if (trimmed.length < 50) return 'Description should be at least 50 characters';
                                                                                if (trimmed.length > 1500) return 'Description cannot exceed 1500 characters';
                                                                                return true;
                                                                            }
                                                                        })}
                                                                        onBlur={(e) => {
                                                                            const trimmed = e.target.value.trim();
                                                                            if (trimmed !== e.target.value) {
                                                                                setValue('about', trimmed, { shouldValidate: true });
                                                                            }
                                                                        }}
                                                                    ></textarea>
                                                                    {renderError(errors.about)}
                                                                    {/* <div className="text-end mt-1">
                                                                        <small className={watch('about')?.trim().length > 1500 ? 'text-danger' : 'text-muted'}>
                                                                            Characters: {watch('about')?.trim().length || 0}/1500
                                                                        </small>
                                                                    </div> */}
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
                                                                            required: 'Address is required.',
                                                                            minLength: {
                                                                                value: 5,
                                                                                message: 'Address must be at least 5 characters'
                                                                            },
                                                                            maxLength: {
                                                                                value: 200,
                                                                                message: 'Address cannot exceed 200 characters'
                                                                            },
                                                                            validate: (value) => {
                                                                                const trimmed = (value || '').trim();
                                                                                if (trimmed.length < 5) return 'Address must be at least 5 characters';
                                                                                if (trimmed.length > 200) return 'Address cannot exceed 200 characters';
                                                                                return true;
                                                                            }
                                                                        })}
                                                                        onBlur={(e) => {
                                                                            const trimmed = e.target.value.trim();
                                                                            if (trimmed !== e.target.value) {
                                                                                setValue('businessAddressReq.address', trimmed, { shouldValidate: true });
                                                                            }
                                                                        }}
                                                                    />
                                                                    {renderError(errors.businessAddressReq?.address)}
                                                                </div>
                                                            </div>


                                                            {/* City */}
                                                            {/* City */}
                                                            <div className="col-xl-6">
                                                                <div className="form-group form-border">
                                                                    <label className="lableTitle">City<span style={{ color: 'red' }}>*</span></label>
                                                                    <div className="selects">
                                                                        <Select
                                                                            options={cityOptions}
                                                                            placeholder="Select City"
                                                                            className={`location form-control ${errors.businessAddressReq?.city ? 'is-invalid' : ''}`}
                                                                            {...register('businessAddressReq.city', {
                                                                                required: 'City is required.',
                                                                                validate: (value) => {
                                                                                    const trimmed = (value || '').trim();
                                                                                    if (trimmed.length < 2) return 'City must be at least 2 characters';
                                                                                    if (trimmed.length > 100) return 'City cannot exceed 100 characters';
                                                                                    return true;
                                                                                }
                                                                            })}
                                                                            onChange={(selected) => {
                                                                                if (selected) {
                                                                                    const trimmed = selected.label.trim();
                                                                                    setValue('businessAddressReq.city', trimmed, { shouldValidate: true });
                                                                                }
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
                                                                            {...register('businessAddressReq.stateId', { required: 'State is required.' })}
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
                                                                            {...register('businessAddressReq.countryId', { required: 'Country is required.' })}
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
                                                                            required: 'Zip code is required.',
                                                                            pattern: {
                                                                                value: /^[0-9]{6}$/,
                                                                                message: 'Zip code must be exactly 6 digits.'
                                                                            },
                                                                            validate: (value) => {
                                                                                const trimmed = (value || '').trim();
                                                                                if (!/^[0-9]{6}$/.test(trimmed)) return 'Zip code must be exactly 6 digits';
                                                                                return true;
                                                                            }
                                                                        })}
                                                                        onKeyDown={(e) => {
                                                                            if (
                                                                                ["Backspace", "Delete", "Tab", "ArrowLeft", "ArrowRight"].includes(e.key)
                                                                            ) return;
                                                                            if (!/^[0-9]$/.test(e.key)) e.preventDefault();
                                                                        }}
                                                                        onBlur={(e) => {
                                                                            const trimmed = e.target.value.trim();
                                                                            if (trimmed !== e.target.value) {
                                                                                setValue('businessAddressReq.zipcode', trimmed, { shouldValidate: true });
                                                                            }
                                                                        }}
                                                                    />
                                                                    {renderError(errors.businessAddressReq?.zipcode)}
                                                                </div>
                                                            </div>

                                                            {/* Hidden Lat/Lng (auto-populated) */}
                                                            <input
                                                                type="hidden"
                                                                {...register('businessAddressReq.latitude', {
                                                                    required: 'Latitude is required.',
                                                                    valueAsNumber: true,
                                                                })}
                                                            />
                                                            <input
                                                                type="hidden"
                                                                {...register('businessAddressReq.longitude', {
                                                                    required: 'Longitude is required.',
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
                                                        <h4 className="fs-5 fw-medium"><BsStopwatch className="text-primary me-2" />Working Hours <span style={{ color: 'red' }}>*</span></h4>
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
                                                                    <label className="lableTitle">Item Name<span style={{ color: 'red' }}>*</span></label>
                                                                    <input
                                                                        type="text"
                                                                        className={`form-control rounded ${currentMenuItem.itemName && currentMenuItem.itemName.trim().length < 2 ? 'is-invalid' : ''}`}
                                                                        placeholder="Item Name"
                                                                        name="itemName"
                                                                        value={currentMenuItem.itemName}
                                                                        onChange={handleMenuChange}
                                                                        maxLength={100}
                                                                        onBlur={(e) => {
                                                                            const trimmed = e.target.value.trim();
                                                                            if (trimmed !== e.target.value) {
                                                                                setCurrentMenuItem(prev => ({ ...prev, itemName: trimmed }));
                                                                            }
                                                                        }}
                                                                    />
                                                                    {currentMenuItem.itemName && currentMenuItem.itemName.trim().length < 2 && (
                                                                        <div className="text-danger small mt-1">
                                                                            Item Name must be at least 2 characters
                                                                        </div>
                                                                    )}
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
                                                    {userDetails?.roleId === "6890735b300a1e50ba68cb5b" &&
                                                        userDetails?.roleName === "BusinessOwner" &&
                                                        changeRequestMode ? (
                                                        <button
                                                            type="button"
                                                            onClick={onRequestChangeClick}
                                                            className="btn btn-primary rounded-pill fw-medium"
                                                            disabled={loadingAction !== null}
                                                        >
                                                            {loadingAction === "requestChange"
                                                                ? "Submitting..."
                                                                : "Request for Change"}

                                                            {loadingAction !== "requestChange" && (
                                                                <BsArrowRightCircle className="ms-2" />
                                                            )}
                                                        </button>
                                                    ) : (
                                                        <>
                                                            {/* Save As Draft */}
                                                            <button
                                                                type="button"
                                                                onClick={onDraftClick}
                                                                className="btn btn-outline-primary rounded-pill fw-medium"
                                                                disabled={loadingAction !== null}
                                                            >
                                                                {loadingAction === "draft"
                                                                    ? "Saving..."
                                                                    : "Save as Draft"}
                                                            </button>

                                                            {/* Admin Approve Button */}
                                                            {userDetails?.roleName === "Admin" ? (
                                                                <button
                                                                    type="button"
                                                                    onClick={onApprovalClick}
                                                                    className="btn btn-primary rounded-pill fw-medium"
                                                                    disabled={loadingAction !== null}
                                                                >
                                                                    {loadingAction === "approval"
                                                                        ? "Approving..."
                                                                        : "Approve"}

                                                                    {loadingAction !== "approval" && (
                                                                        <BsArrowRightCircle className="ms-2" />
                                                                    )}
                                                                </button>
                                                            ) : (
                                                                <button
                                                                    type="button"
                                                                    onClick={onApprovalClick}
                                                                    className="btn btn-primary rounded-pill fw-medium"
                                                                    disabled={loadingAction !== null}
                                                                >
                                                                    {loadingAction === "approval"
                                                                        ? "Submitting..."
                                                                        : "Submit For Approval"}

                                                                    {loadingAction !== "approval" && (
                                                                        <BsArrowRightCircle className="ms-2" />
                                                                    )}
                                                                </button>
                                                            )}
                                                        </>
                                                    )}
                                                </div>


                                            </div>
                                        </div>


                                    </form>

                                    <div className="row align-items-start g-4">
                                        <div className="col-xl-12 col-lg-12 col-md-12">
                                            <p className="text-muted m-0">
                                                © {new Date().getFullYear()} BuzzUpp. Develop with{' '}
                                                <FaHeart className="ms-1 text-danger" /> By{' '}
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
    )
}

