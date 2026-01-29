'use client';
import React, { useState, ChangeEvent, useEffect, Suspense, useRef } from 'react'
import Link from 'next/link'
import dynamic from 'next/dynamic'
import Select, { MultiValue, SingleValue } from 'react-select';
import { useForm, FieldError, FieldErrorsImpl, Merge, FieldValues, useFieldArray } from 'react-hook-form'
import AdminNavbar from '../components/navbar/admin-navbar'
import AdminSidebar from '../components/admin/admin-sidebar'
import { FaGlassCheers, FaMusic, FaUserFriends, FaCouch, FaBeer, FaUmbrellaBeach, FaBell, FaCocktail, FaStar, FaParking, FaMask, FaWifi, FaPlug } from 'react-icons/fa'
import { FaFile, FaHeart } from 'react-icons/fa6'
import { BsArrowLeftCircle, BsArrowRightCircle, BsCalendar, BsFeather, BsGeoAlt, BsImages, BsPatchQuestionFill, BsPlayCircleFill, BsPlusCircle, BsStopwatch, BsX } from 'react-icons/bs'
import BackToTop from '../components/back-to-top'
import adminServices from '../services/admin-services';
import { useRouter, useParams, useSearchParams } from 'next/navigation';
import { convertImageToBase64 } from '../utils/fileUtils';
import SweetAlertService from '../services/SweetAlertService';
import { MapProvider } from '@/google-maps/map-provider';
import { MapComponent } from '@/google-maps/component/map';
import AdminNavbarDark from '../components/navbar/admin-navbar-dark';
import NavbarDark from '../components/navbar/navbar-dark';


type FormData = {
    title: string;
    organizer: string;
    description: string;
    date: string;
    time: string;
    location: string;
    email: string,
    socialMediaURL: string,
    contactNumber: string,
    longitude: number,
    latitude: number,
    category: string;
    isFeatured: boolean;
    status: 'upcoming' | 'ongoing' | 'completed';
    media: string;
    mediaType: string;
    ticketsReq: Ticket[];
    features: string[];
    galleryImages: string[];
    metaTitle: string,
    metaDescription: string,
    metaKeyword: string,

};

type Ticket = {
    image: string;
    title: string;
    tag: string;
    price: string;
};

type SelectOption = {
    value: string;
    label: string;
};

type Feature = {
    id: string;
    featureName: string;
};

type Category = {
    id: string;
    name: string;
};

// Event Status IDs constants
const EVENT_STATUS_IDS = {
    DRAFT: "68a47931c721fae031e278ea",
    SUBMITTED_FOR_APPROVAL: "68a47950c721fae031e278eb"
};

// Custom validation functions
const validateRequiredTrimmed = (value: string, fieldName: string = 'This field') => {
    if (!value || value.trim() === '') {
        return `${fieldName} is required.`;
    }
    return true;
};

const validateMinLengthTrimmed = (minLength: number, value: string, fieldName: string = 'This field') => {
    const trimmedValue = value?.trim() || '';
    if (trimmedValue.length < minLength) {
        return `${fieldName} must be at least ${minLength} characters.`;
    }
    return true;
};

const validateMaxLengthTrimmed = (maxLength: number, value: string, fieldName: string = 'This field') => {
    const trimmedValue = value?.trim() || '';
    if (trimmedValue.length > maxLength) {
        return `${fieldName} cannot exceed ${maxLength} characters.`;
    }
    return true;
};

const validateNoOnlySpaces = (value: string, fieldName: string = 'This field') => {
    if (value && value.trim() === '' && value.length > 0) {
        return `Invalid ${fieldName.toLowerCase()}.`;
    }
    return true;
};

const validateEmail = (value: string) => {
    const trimmedValue = value?.trim() || '';
    if (!trimmedValue) {
        return 'Email is required.';
    }
    const emailPattern = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;
    if (!emailPattern.test(trimmedValue)) {
        return 'Invalid email address.';
    }
    return true;
};

const validateURL = (value: string) => {
    const trimmedValue = value?.trim() || '';
    if (!trimmedValue) {
        return 'Social Media URL is required.';
    }
    const urlPattern = /^(https?:\/\/)?(www\.)?[a-z0-9\-]+\.[a-z]{2,}(\/\S*)?$/i;
    if (!urlPattern.test(trimmedValue)) {
        return 'Invalid URL format.';
    }
    return true;
};

const validatePhone = (value: string) => {
    const trimmedValue = value?.trim() || '';
    if (!trimmedValue) {
        return 'Mobile Number is required.';
    }
    if (!/^[0-9]{10}$/.test(trimmedValue)) {
        return 'Invalid Mobile number (10 digits required).';
    }
    return true;
};

export default function EventAddList() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <EventAddListing />
        </Suspense>
    );
}

function EventAddListing() {

    const router = useRouter();
    const searchParams = useSearchParams();
    const eventId = searchParams.get('id');
    const isEditMode = Boolean(eventId);

    // Create ref for auto-scroll functionality
    const formTopRef = useRef<HTMLDivElement>(null);

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        control,
        setValue,
        watch,
        reset,
        trigger,
        setError,
        clearErrors,
    } = useForm<FormData>({
        defaultValues: {
            ticketsReq: [],
            features: [],
            galleryImages: [],
            status: 'upcoming',
            isFeatured: false,
            mediaType: '',
            media: '',
            longitude: 0,
            latitude: 0,
               metaTitle: '',
            metaDescription: '',
            metaKeyword: ''
        }
    });

    const { fields: ticketFields, append: appendTicket, remove: removeTicket } = useFieldArray({
        control,
        name: "ticketsReq"
    });

    const [successMessage, setSuccessMessage] = useState('');
    const [errorMessage, setErrorMessage] = useState('');
    const [currentTicket, setCurrentTicket] = useState<Ticket>({
        image: '',
        title: '',
        tag: '',
        price: ''
    });

    // State for dynamic data
    const [eventCategories, setEventCategories] = useState<SelectOption[]>([]);
    const [eventFeatures, setEventFeatures] = useState<Feature[]>([]);
    const [loading, setLoading] = useState(true);

    // State for tracking which action is being performed
    const [isSubmittingForApproval, setIsSubmittingForApproval] = useState(false);
    const [isSavingAsDraft, setIsSavingAsDraft] = useState(false);
    const [touchedFields, setTouchedFields] = useState<Set<string>>(new Set());

    const [showMap, setShowMap] = useState(true);
    const [selectedMapLocation, setSelectedMapLocation] = useState<{
        lat: number;
        lng: number;
        address: string;
    } | null>(null);

    // State to track if draft validation has been triggered
    const [draftValidationTriggered, setDraftValidationTriggered] = useState(false);

    const EventEventstatusOptions: SelectOption[] = [
        { value: 'upcoming', label: 'Upcoming' },
        { value: 'ongoing', label: 'Ongoing' },
        { value: 'completed', label: 'Completed' },
    ];

    const mediaTypeOptions: SelectOption[] = [
        { value: 'image', label: 'Image' },
        { value: 'video', label: 'Video' },
    ];

    // Function to scroll to top of form
    const scrollToTop = () => {
        if (formTopRef.current) {
            formTopRef.current.scrollIntoView({ behavior: 'smooth' });
        } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    // Auto-scroll when there's an error message
    useEffect(() => {
        if (errorMessage || successMessage) {
            const scrollPosition = window.scrollY;
            // Only scroll if we're not already near the top
            if (scrollPosition > 100) {
                setTimeout(() => {
                    scrollToTop();
                }, 100);
            }
        }
    }, [errorMessage, successMessage]);

    // Auto-scroll when there are form errors
    useEffect(() => {
        if (Object.keys(errors).length > 0) {
            const firstErrorField = Object.keys(errors)[0] as keyof FormData;
            if (touchedFields.has(firstErrorField)) {
                setTimeout(() => {
                    scrollToTop();
                }, 100);
            }
        }
    }, [errors, touchedFields]);

    const handleFieldChange = (fieldName: keyof FormData, value: string) => {
        setTouchedFields(prev => new Set(prev).add(fieldName));

        // Check if value contains only spaces
        if (value && value.trim() === '' && value.length > 0) {
            const fieldLabels: Record<keyof FormData, string> = {
                title: 'Event title',
                organizer: 'Organizer',
                description: 'Description',
                date: 'Date',
                time: 'Time',
                location: 'Location',
                email: 'Email',
                socialMediaURL: 'Social Media URL',
                contactNumber: 'Mobile Number',
                longitude: 'Longitude',
                latitude: 'Latitude',
                category: 'Category',
                isFeatured: 'Featured',
                status: 'Status',
                media: 'Media',
                mediaType: 'Media Type',
                ticketsReq: 'Tickets',
                features: 'Features',
                galleryImages: 'Gallery Images',
                metaTitle: 'Meta Title',
                metaDescription: 'Meta Description',
                metaKeyword: 'Meta Keyword'
            };

            setError(fieldName, {
                type: 'manual',
                message: `Invalid ${fieldLabels[fieldName].toLowerCase()}.`
            });
        } else if (errors[fieldName]) {
            clearErrors(fieldName);
        }
    };

    // Fetch categories and features on component mount
    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);

                // Fetch categories
                const categoriesResponse = await adminServices.getEventCategoryList();
                if (categoriesResponse.isSuccessful && categoriesResponse.data) {
                    const categoryOptions = categoriesResponse.data.map((category: Category) => ({
                        value: category.id,
                        label: category.name
                    }));
                    setEventCategories(categoryOptions);
                }

                // Fetch features
                const featuresResponse = await adminServices.getEventFeatureList();
                if (featuresResponse.isSuccessful && featuresResponse.data) {
                    setEventFeatures(featuresResponse.data);
                }
            } catch (error) {
                console.error('Error fetching data:', error);
                setErrorMessage('Failed to load required data');
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    useEffect(() => {
        if (!eventId) return;
        if (isEditMode && eventId) {
            const fetchEventDetails = async () => {
                try {
                    setErrorMessage('');
                    const response = await adminServices.getEventDetailsById(eventId);
                    console.log('Response Data from API =>', response);

                    if (response.data) {
                        const eventData = response.data;
                        const eventDate = new Date(eventData.date);
                        const formattedDate = eventDate.toISOString().split('T')[0];

                        // Normalize features to array of IDs
                        const normalizedFeatures = eventData.features?.map((feature: any) =>
                            typeof feature === 'string' ? feature : feature.id
                        ) || [];

                        reset({
                            ...eventData,
                            date: formattedDate,
                            ticketsReq: eventData.getTicketLists || [],
                            status: eventData.status as 'upcoming' | 'ongoing' | 'completed',
                            features: normalizedFeatures,
                            // Category is automatically included from ...eventData
                        });
                    }
                } catch (error) {
                    console.error('Error fetching event details:', error);
                    setErrorMessage('Failed to load event details');
                }
            };

            fetchEventDetails();
        }
    }, [isEditMode, eventId, reset]);

    const handleTicketChange = (e: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setCurrentTicket(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const addTicket = () => {
        if (currentTicket.title && currentTicket.price) {
            appendTicket(currentTicket);
            setCurrentTicket({
                image: '',
                title: '',
                tag: '',
                price: ''
            });
        }
    };

    const handleFileUpload = async (file: File, setter: (value: string) => void) => {
        try {
            const currentMediaType = watch('mediaType');
            const allowedTypes = currentMediaType === 'image' ? ['image/*'] : ['video/*'];

            const base64 = await convertImageToBase64(
                file,
                10,
                allowedTypes
            );
            setter(base64);
            setErrorMessage('');
        } catch (error) {
            console.error('Error uploading file:', error);
            setErrorMessage(error instanceof Error ? error.message : 'Failed to upload file. Please try again.');
        }
    };

    // Validate only the required fields for draft
    const validateDraftFields = (data: FormData): boolean => {
        let isValid = true;

        // Validate title
        const titleValidation = validateNoOnlySpaces(data.title, 'Event title') !== true ? 
            validateNoOnlySpaces(data.title, 'Event title') : 
            validateRequiredTrimmed(data.title, 'Event title');
        
        if (titleValidation !== true) {
            setError('title', {
                type: 'manual',
                message: titleValidation as string
            });
            isValid = false;
        } else if (validateMinLengthTrimmed(2, data.title, 'Event title') !== true) {
            setError('title', {
                type: 'manual',
                message: validateMinLengthTrimmed(2, data.title, 'Event title') as string
            });
            isValid = false;
        } else if (errors.title) {
            clearErrors('title');
        }

        // Validate organizer
        const organizerValidation = validateNoOnlySpaces(data.organizer, 'Organizer') !== true ? 
            validateNoOnlySpaces(data.organizer, 'Organizer') : 
            validateRequiredTrimmed(data.organizer, 'Organizer');
        
        if (organizerValidation !== true) {
            setError('organizer', {
                type: 'manual',
                message: organizerValidation as string
            });
            isValid = false;
        } else if (validateMinLengthTrimmed(2, data.organizer, 'Organizer') !== true) {
            setError('organizer', {
                type: 'manual',
                message: validateMinLengthTrimmed(2, data.organizer, 'Organizer') as string
            });
            isValid = false;
        } else if (errors.organizer) {
            clearErrors('organizer');
        }

        // Email validation
        const emailValidation = validateEmail(data.email);
        if (emailValidation !== true) {
            setError('email', {
                type: 'manual',
                message: emailValidation as string
            });
            isValid = false;
        } else if (errors.email) {
            clearErrors('email');
        }

        // Contact Number
        const phoneValidation = validatePhone(data.contactNumber);
        if (phoneValidation !== true) {
            setError('contactNumber', {
                type: 'manual',
                message: phoneValidation as string
            });
            isValid = false;
        } else if (errors.contactNumber) {
            clearErrors('contactNumber');
        }

        // Validate category
        const categoryValidation = validateRequiredTrimmed(data.category, 'Event\'s Category');
        if (categoryValidation !== true) {
            setError('category', {
                type: 'manual',
                message: categoryValidation as string
            });
            isValid = false;
        } else if (errors.category) {
            clearErrors('category');
        }

        // Date validation
        const dateValidation = validateRequiredTrimmed(data.date, 'Event date');
        if (dateValidation !== true) {
            setError('date', {
                type: 'manual',
                message: dateValidation as string
            });
            isValid = false;
        } else if (errors.date) {
            clearErrors('date');
        }

        return isValid;
    };

    const handleEventMapLocationSelect = (geocodingResults: any[]) => {
        if (geocodingResults && geocodingResults[0]) {
            const result = geocodingResults[0];
            const location = result.geometry.location;

            setValue("location", result.formatted_address, { shouldValidate: true });
            setValue("latitude", location.lat(), { shouldValidate: true });
            setValue("longitude", location.lng(), { shouldValidate: true });

            setSelectedMapLocation({
                lat: location.lat(),
                lng: location.lng(),
                address: result.formatted_address,
            });

            setShowMap(true);
        }
    };

    const getLatLngFromAddress = async (address: string) => {
        try {
            const geocoder = new google.maps.Geocoder();

            return new Promise<{ lat: number; lng: number } | null>((resolve) => {
                geocoder.geocode({ address }, (results, status) => {
                    if (status === google.maps.GeocoderStatus.OK && results && results[0]) {
                        const location = results[0].geometry.location;
                        resolve({ lat: location.lat(), lng: location.lng() });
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

    // Generic submit function that handles both draft and approval actions
    const submitEvent = async (
        data: FormData,
        eventStatusId: string,
        shouldValidate: boolean = true
    ) => {
        try {
            setSuccessMessage("");
            setErrorMessage("");

            // Scroll to top to show any validation messages
            scrollToTop();

            // If validation is required, check if form is valid
            if (shouldValidate) {
                if (eventStatusId === EVENT_STATUS_IDS.DRAFT) {
                    // For draft, only validate specific fields
                    const isValid = validateDraftFields(data);
                    if (!isValid) {
                        setDraftValidationTriggered(true);
                        return;
                    }
                } else {
                    // For approval, validate all required fields
                    const isValid = await trigger();
                    if (!isValid) {
                        return;
                    }
                }
            }

            let latitude = data.latitude;
            let longitude = data.longitude;

            // If no lat/lng but user entered an address → try geocoding
            if ((!latitude || !longitude) && data.location) {
                const coords = await getLatLngFromAddress(data.location);
                if (coords) {
                    latitude = coords.lat;
                    longitude = coords.lng;
                    setValue("latitude", latitude, { shouldValidate: true });
                    setValue("longitude", longitude, { shouldValidate: true });
                } else {
                    setErrorMessage("Could not fetch coordinates for the entered address. Please select a valid location on map.");
                    return; // stop submission
                }
            }

            //If still no coordinates → block submission
            if (!latitude || !longitude) {
                setErrorMessage("Event location is required. Please enter a valid address or select on map.");
                return;
            }

            // Trim all string fields before submission
            const trimmedData: FormData = {
                ...data,
                title: data.title?.trim() || '',
                organizer: data.organizer?.trim() || '',
                description: data.description?.trim() || '',
                email: data.email?.trim() || '',
                socialMediaURL: data.socialMediaURL?.trim() || '',
                contactNumber: data.contactNumber?.trim() || '',
                location: data.location?.trim() || '',
                time: data.time?.trim() || '',
                metaTitle: data.metaTitle?.trim() || '',
                metaDescription: data.metaDescription?.trim() || '',
                metaKeyword: data.metaKeyword?.trim() || ''
            };

            const eventData: any = {
                ...trimmedData,
                latitude,
                longitude,
                eventStatusId,
                ...(isEditMode && eventId ? { id: eventId } : {}),
            };

            console.log("Submitting eventData", eventData);

            let response;
            if (isEditMode && eventId) {
                response = await adminServices.updateEvent(eventData);
            } else {
                response = await adminServices.createEvent(eventData);
            }

            if (response?.isSuccessful) {
                const actionMessage =
                    eventStatusId === EVENT_STATUS_IDS.DRAFT
                        ? "Event saved as draft successfully!"
                        : "Event submitted for approval successfully!";

                SweetAlertService.success({
                    message: response.messageDetail?.message || actionMessage,
                });
                router.push("/new-business-register");
            }
        } catch (error: any) {
            console.error("Submission error:", error);
            const message =
                error.response?.data?.message ||
                "Failed to submit event. Please try again.";
            setErrorMessage(message);
        }
    };

    // Handler for Save as Draft button
    const handleSaveAsDraft = async () => {
        setIsSavingAsDraft(true);
        const formData = watch(); // Get current form data
        await submitEvent(formData, EVENT_STATUS_IDS.DRAFT, true); // Validate only required fields for draft
        setIsSavingAsDraft(false);
    };

    // Handler for Submit for Approval button
    const handleSubmitForApproval = async (data: FormData) => {
        setIsSubmittingForApproval(true);
        await submitEvent(data, EVENT_STATUS_IDS.SUBMITTED_FOR_APPROVAL, true); // Full validation required
        setIsSubmittingForApproval(false);
    };

    const renderError = (error: FieldError | Merge<FieldError, FieldErrorsImpl<any>> | undefined) => {
        if (!error) return null;
        return <div className="invalid-feedback">{error.message as React.ReactNode}</div>;
    };

    // Icon mapping for features
    const featureIcons: Record<string, React.ElementType> = {
        'Welcome Drinks': FaGlassCheers,
        'Live DJ': FaMusic,
        'VIP Lounge Access': FaUserFriends,
        'Reserved Seating': FaCouch,
        'Unlimited Bar Access': FaBeer,
        'Rooftop Ambience': FaUmbrellaBeach,
        'Event Alerts': FaBell,
        'Signature Cocktails': FaCocktail,
        'Celebrity Appearances': FaStar,
        'Free Parking': FaParking,
        'On-Site Security': FaUserFriends,
        'Emergency Exits': FaBell,
        'First Aid Available': FaMask,
        'CCTV Surveillance': FaWifi,
        'ID Check Required': FaPlug
    };

    return (
        <>
            {/* <AdminNavbarDark /> */}
            <NavbarDark />
            <section className="p-0">
                <div className="container-fluid p-0">
                    <div className="row user-dashboard g-0">
                        {/* <AdminSidebar /> */}
                        <div className="col-xl-12 col-lg-12 col-md-12 pt-lg-0 pt-5">
                            <div className="user-dashboard-box bg-light">
                                <div className="dashHeader p-xl-5 p-4 pb-xl-0 pb-0 py-lg-0 py-5">
                                    <h2 className="fw-medium mb-0">
                                        Register New Event
                                    </h2>
                                </div>

                                {/* Add ref for auto-scroll functionality */}
                                <div ref={formTopRef}></div>

                                <div className="dashCaption p-xl-5 p-3 p-md-4">
                                    {successMessage && (
                                        <div className="alert alert-success mb-4" id="success-message">
                                            {successMessage}
                                        </div>
                                    )}
                                    {errorMessage && (
                                        <div className="alert alert-danger mb-4" id="error-message">
                                            {errorMessage}
                                        </div>
                                    )}

                                    {loading ? (
                                        <div className="text-center py-5">
                                            <div className="spinner-border text-primary" role="status">
                                                <span className="visually-hidden">Loading...</span>
                                            </div>
                                            <p className="mt-2">Loading event data...</p>
                                        </div>
                                    ) : (
                                        <form>
                                            {/* Basic Information Section */}
                                            <div className="row align-items-start g-4 mb-lg-5 mb-4">
                                                <div className="col-xl-12 col-lg-12 col-md-12">
                                                    <div className="card rounded-3 shadow-sm">
                                                        <div className="card-header py-4 px-4">
                                                            <h4 className="fs-5 fw-medium"><FaFile className="text-primary me-2" />Basic Informations</h4>
                                                        </div>
                                                        <div className="card-body">
                                                            <div className="row">
                                                                <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12">
                                                                    <div className="form-group form-border">
                                                                        <label className="lableTitle">Event Title <span style={{ color: 'red' }}>*</span></label>
                                                                        <input
                                                                            type="text"
                                                                            maxLength={200}
                                                                            className={`form-control rounded ${errors.title ? 'is-invalid' : ''}`}
                                                                            placeholder="Summer Music Festival"
                                                                            {...register('title', {
                                                                                validate: {
                                                                                    required: (value) => validateRequiredTrimmed(value, 'Event title'),
                                                                                    noOnlySpaces: (value) => validateNoOnlySpaces(value, 'Event title'),
                                                                                    minLength: (value) => validateMinLengthTrimmed(2, value, 'Event title')
                                                                                }
                                                                            })}
                                                                            onChange={(e) => {
                                                                                register('title').onChange(e);
                                                                                handleFieldChange('title', e.target.value);
                                                                            }}
                                                                        />
                                                                        {renderError(errors.title)}
                                                                    </div>
                                                                </div>
                                                                <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12">
                                                                    <div className="form-group form-border">
                                                                        <label className="lableTitle">Organizer<span style={{ color: 'red' }}>*</span></label>
                                                                        <input
                                                                            type="text"
                                                                            className={`form-control rounded ${errors.organizer ? 'is-invalid' : ''}`}
                                                                            placeholder="Event Organizer Name"
                                                                            {...register('organizer', {
                                                                                validate: {
                                                                                    required: (value) => validateRequiredTrimmed(value, 'Organizer'),
                                                                                    noOnlySpaces: (value) => validateNoOnlySpaces(value, 'Organizer'),
                                                                                    minLength: (value) => validateMinLengthTrimmed(2, value, 'Organizer')
                                                                                }
                                                                            })}
                                                                            onChange={(e) => {
                                                                                register('organizer').onChange(e);
                                                                                handleFieldChange('organizer', e.target.value);
                                                                            }}
                                                                        />
                                                                        {renderError(errors.organizer)}
                                                                    </div>
                                                                </div>

                                                                <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12">
                                                                    <div className="form-group form-border">
                                                                        <label className="lableTitle">Email<span style={{ color: 'red' }}>*</span></label>
                                                                        <input
                                                                            type="email"
                                                                            maxLength={80}
                                                                            className={`form-control rounded ${errors.email ? 'is-invalid' : ''}`}
                                                                            placeholder="Enter Email"
                                                                            {...register('email', {
                                                                                validate: {
                                                                                    email: (value) => validateEmail(value)
                                                                                }
                                                                            })}
                                                                            onChange={(e) => {
                                                                                register('email').onChange(e);
                                                                                handleFieldChange('email', e.target.value);
                                                                            }}
                                                                        />
                                                                        {renderError(errors.email)}
                                                                    </div>
                                                                </div>

                                                                <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12">
                                                                    <div className="form-group form-border">
                                                                        <label className="lableTitle">Mobile Number<span style={{ color: 'red' }}>*</span></label>
                                                                        <input
                                                                            type="tel"
                                                                            maxLength={10}
                                                                            className={`form-control rounded ${errors.contactNumber ? 'is-invalid' : ''}`}
                                                                            placeholder="Enter Mobile Number"
                                                                            {...register('contactNumber', {
                                                                                validate: {
                                                                                    phone: (value) => validatePhone(value)
                                                                                }
                                                                            })}
                                                                            onChange={(e) => {
                                                                                register('contactNumber').onChange(e);
                                                                                handleFieldChange('contactNumber', e.target.value);
                                                                            }}
                                                                            onKeyDown={(e) => {
                                                                                if (
                                                                                    ["Backspace", "Delete", "Tab", "ArrowLeft", "ArrowRight"].includes(e.key)
                                                                                ) return;
                                                                                if (!/^[0-9]$/.test(e.key)) e.preventDefault();
                                                                            }}
                                                                        />
                                                                        {renderError(errors.contactNumber)}
                                                                    </div>
                                                                </div>

                                                                <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12">
                                                                    <div className="form-group form-border">
                                                                        <label className="lableTitle">Social Media URL<span style={{ color: 'red' }}>*</span></label>
                                                                        <input
                                                                            type="url"
                                                                            className={`form-control rounded ${errors.socialMediaURL ? 'is-invalid' : ''}`}
                                                                            placeholder="Enter Social Media URL (e.g., https://...)"
                                                                            {...register('socialMediaURL', {
                                                                                validate: {
                                                                                    url: (value) => validateURL(value),
                                                                                    noOnlySpaces: (value) => validateNoOnlySpaces(value, 'Social Media URL'),
                                                                                    minLength: (value) => validateMinLengthTrimmed(10, value, 'Social Media URL')
                                                                                }
                                                                            })}
                                                                            onChange={(e) => {
                                                                                register('socialMediaURL').onChange(e);
                                                                                handleFieldChange('socialMediaURL', e.target.value);
                                                                            }}
                                                                        />
                                                                        {renderError(errors.socialMediaURL)}
                                                                    </div>
                                                                </div>

                                                                <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12">
                                                                    <div className="form-group form-border">
                                                                        <label className="lableTitle">Event's Category<span style={{ color: 'red' }}>*</span></label>
                                                                        <div className="selects">
                                                                            <Select
                                                                                placeholder="Select Category"
                                                                                options={eventCategories}
                                                                                className={`Eventscategories form-control ${errors.category ? 'is-invalid' : ''}`}
                                                                                value={eventCategories.find(option => option.value === watch('category'))}
                                                                                {...register('category', { 
                                                                                    validate: {
                                                                                        required: (value) => validateRequiredTrimmed(value, 'Event\'s Category')
                                                                                    }
                                                                                })}
                                                                                onChange={(selected: any) => {
                                                                                    if (selected) {
                                                                                        setValue('category', selected.value, { shouldValidate: true });
                                                                                    }
                                                                                }}

                                                                                menuPortalTarget={document.body}
                                                                            />
                                                                            {renderError(errors.category)}
                                                                        </div>
                                                                    </div>
                                                                </div>

                                                                {/* Meta Title - Now Optional */}
                                                                <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12">
                                                                    <div className="form-group form-border">
                                                                        <label className="lableTitle">Meta Title<BsPatchQuestionFill className="lableTip" data-bs-toggle="tooltip" data-bs-title="Maximum 10 keywords related with business" /></label>
                                                                        <input
                                                                            type="text"
                                                                            maxLength={200}
                                                                            className={`form-control rounded ${errors.metaTitle ? 'is-invalid' : ''}`}
                                                                            placeholder="Type Meta Title (Optional)"
                                                                            {...register('metaTitle', {
                                                                                validate: {
                                                                                    noOnlySpaces: (value) => !value || value.trim() === '' && value.length > 0 ? 'Invalid meta title.' : true,
                                                                                    minLength: (value) => !value || validateMinLengthTrimmed(3, value, 'Meta Title') === true ? true : validateMinLengthTrimmed(3, value, 'Meta Title')
                                                                                }
                                                                            })}
                                                                            onChange={(e) => {
                                                                                register('metaTitle').onChange(e);
                                                                                handleFieldChange('metaTitle', e.target.value);
                                                                            }}
                                                                        />
                                                                        {errors.metaTitle && renderError(errors.metaTitle)}
                                                                    </div>
                                                                </div>

                                                                {/* Meta Description - Now Optional */}
                                                                <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12">
                                                                    <div className="form-group form-border">
                                                                        <label className="lableTitle">Meta Description<BsPatchQuestionFill className="lableTip" data-bs-toggle="tooltip" data-bs-title="Maximum 10 keywords related with business" /></label>
                                                                        <input
                                                                            type="text"
                                                                            maxLength={200}
                                                                            className={`form-control rounded ${errors.metaDescription ? 'is-invalid' : ''}`}
                                                                            placeholder="Type Meta Description (Optional)"
                                                                            {...register('metaDescription', {
                                                                                validate: {
                                                                                    noOnlySpaces: (value) => !value || value.trim() === '' && value.length > 0 ? 'Invalid meta description.' : true,
                                                                                    minLength: (value) => !value || validateMinLengthTrimmed(10, value, 'Meta Description') === true ? true : validateMinLengthTrimmed(10, value, 'Meta Description')
                                                                                }
                                                                            })}
                                                                            onChange={(e) => {
                                                                                register('metaDescription').onChange(e);
                                                                                handleFieldChange('metaDescription', e.target.value);
                                                                            }}
                                                                        />
                                                                        {errors.metaDescription && renderError(errors.metaDescription)}
                                                                    </div>
                                                                </div>

                                                                {/* Meta Keyword - Now Optional */}
                                                                <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12">
                                                                    <div className="form-group form-border">
                                                                        <label className="lableTitle">Meta Keyword<BsPatchQuestionFill className="lableTip" data-bs-toggle="tooltip" data-bs-title="Maximum 10 keywords related with business" /></label>
                                                                        <input
                                                                            type="text"
                                                                            maxLength={200}
                                                                            className={`form-control rounded ${errors.metaKeyword ? 'is-invalid' : ''}`}
                                                                            placeholder="Type Meta Keyword (Optional)"
                                                                            {...register('metaKeyword', {
                                                                                validate: {
                                                                                    noOnlySpaces: (value) => !value || value.trim() === '' && value.length > 0 ? 'Invalid meta keyword.' : true,
                                                                                    minLength: (value) => !value || validateMinLengthTrimmed(3, value, 'Meta Keyword') === true ? true : validateMinLengthTrimmed(3, value, 'Meta Keyword')
                                                                                }
                                                                            })}
                                                                            onChange={(e) => {
                                                                                register('metaKeyword').onChange(e);
                                                                                handleFieldChange('metaKeyword', e.target.value);
                                                                            }}
                                                                        />
                                                                        {errors.metaKeyword && renderError(errors.metaKeyword)}
                                                                    </div>
                                                                </div>

                                                                <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12">
                                                                    <div className="form-group form-border">
                                                                        <label className="lableTitle">Event's Description<span style={{ color: 'red' }}>*</span></label>
                                                                        <textarea
                                                                            className={`form-control rounded ht-150 ${errors.description ? 'is-invalid' : ''}`}
                                                                            placeholder="Describe your event"
                                                                            {...register('description', {
                                                                                validate: {
                                                                                    required: (value) => validateRequiredTrimmed(value, 'Event\'s Description'),
                                                                                    noOnlySpaces: (value) => validateNoOnlySpaces(value, 'Event\'s Description'),
                                                                                    minLength: (value) => validateMinLengthTrimmed(50, value, 'Event\'s Description'),
                                                                                    maxLength: (value) => validateMaxLengthTrimmed(2000, value, 'Event\'s Description')
                                                                                }
                                                                            })}
                                                                            onChange={(e) => {
                                                                                register('description').onChange(e);
                                                                                handleFieldChange('description', e.target.value);
                                                                            }}
                                                                        ></textarea>
                                                                        {renderError(errors.description)}
                                                                    </div>
                                                                </div>
                                                                {/* <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12">
                                                                    <div className="form-check mt-3 ps-5">
                                                                        <input
                                                                            id="featured"
                                                                            className="form-check-input"
                                                                            type="checkbox"
                                                                            {...register('isFeatured')}
                                                                        />
                                                                        <label htmlFor="featured" className="form-check-label text-dark">Featured Event</label>
                                                                    </div>
                                                                </div> */}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Date Section */}
                                            <div className="row align-items-start g-4 mb-lg-5 mb-4">
                                                <div className="col-xl-12 col-lg-12 col-md-12">
                                                    <div className="card rounded-3 shadow-sm">
                                                        <div className="card-header py-4 px-4">
                                                            <h4 className="fs-5 fw-medium"><BsCalendar className="text-primary me-2" />Event Date & Time</h4>
                                                        </div>
                                                        <div className="card-body">
                                                            <div className="row">
                                                                <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12">
                                                                    <div className="form-group form-border">
                                                                        <label className="lableTitle">Event Date<span style={{ color: 'red' }}>*</span></label>
                                                                        <input
                                                                            type="date"
                                                                            className={`form-control rounded ${errors.date ? 'is-invalid' : ''}`}
                                                                            {...register('date', {
                                                                                validate: {
                                                                                    required: (value) => validateRequiredTrimmed(value, 'Event date'),
                                                                                    futureDate: (value) => {
                                                                                        const selectedDate = new Date(value);
                                                                                        const today = new Date();
                                                                                        today.setHours(0, 0, 0, 0); 
                                                                                        return selectedDate >= today || 'Event date must be today or in the future.';
                                                                                    }
                                                                                }
                                                                            })}
                                                                            min={new Date().toISOString().split('T')[0]}
                                                                            onChange={(e) => {
                                                                                register('date').onChange(e);
                                                                                handleFieldChange('date', e.target.value);
                                                                            }}
                                                                        />
                                                                        {renderError(errors.date)}
                                                                    </div>
                                                                </div>
                                                                <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12">
                                                                    <div className="form-group form-border">
                                                                        <label className="lableTitle">Event Time<span style={{ color: 'red' }}>*</span></label>
                                                                        <input
                                                                            type="text"
                                                                            className={`form-control rounded ${errors.time ? 'is-invalid' : ''}`}
                                                                            placeholder="10:00 AM - 8:00 PM"
                                                                            {...register('time', {
                                                                                validate: {
                                                                                    required: (value) => validateRequiredTrimmed(value, 'Event time'),
                                                                                    noOnlySpaces: (value) => validateNoOnlySpaces(value, 'Event time'),
                                                                                    minLength: (value) => validateMinLengthTrimmed(5, value, 'Event time')
                                                                                }
                                                                            })}
                                                                            onChange={(e) => {
                                                                                register('time').onChange(e);
                                                                                handleFieldChange('time', e.target.value);
                                                                            }}
                                                                        />
                                                                        {renderError(errors.time)}
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            {/* Location Section */}
                                            <div className="row align-items-start g-4 mb-lg-5 mb-4">
                                                <div className="col-xl-12 col-lg-12 col-md-12">
                                                    <div className="card rounded-3 shadow-sm">
                                                        <div className="card-header py-4 px-4 d-flex justify-content-between align-items-center">
                                                            <h4 className="fs-5 fw-medium mb-0">
                                                                <BsGeoAlt className="text-primary me-2" /> Event Location
                                                            </h4>
                                                            <button
                                                                type="button"
                                                                className="btn btn-outline-primary btn-sm"
                                                                onClick={() => setShowMap(!showMap)}
                                                            >
                                                                {showMap ? "Hide Map" : "Select on Map"}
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
                                                                                    mapHeight="350px"
                                                                                    onLocationSelect={handleEventMapLocationSelect}
                                                                                />
                                                                            </MapProvider>
                                                                            <small className="text-muted d-block mt-2">
                                                                                Click on the map to select event location. Address will be auto-filled.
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
                                                                                    setValue("location", "");
                                                                                    setValue("latitude", 0);
                                                                                    setValue("longitude", 0);
                                                                                }}
                                                                            >
                                                                                Clear
                                                                            </button>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            )}

                                                            {/* Manual Entry Address Field */}
                                                            <div className="form-group form-border">
                                                                <label className="lableTitle">
                                                                    Location<span style={{ color: "red" }}>*</span>
                                                                    <small className="text-muted ms-2">(or select on map)</small>
                                                                </label>
                                                                <input
                                                                    type="text"
                                                                    className={`form-control rounded ${errors.location ? "is-invalid" : ""}`}
                                                                    placeholder="Event venue address"
                                                                    {...register("location", {
                                                                        validate: {
                                                                            required: (value) => validateRequiredTrimmed(value, 'Location'),
                                                                            noOnlySpaces: (value) => validateNoOnlySpaces(value, 'Location'),
                                                                            minLength: (value) => validateMinLengthTrimmed(10, value, 'Location')
                                                                        }
                                                                    })}
                                                                    onChange={(e) => {
                                                                        register('location').onChange(e);
                                                                        handleFieldChange('location', e.target.value);
                                                                    }}
                                                                />
                                                                {renderError(errors.location)}
                                                            </div>

                                                            {/* Hidden Lat/Lng Fields */}
                                                            <input type="hidden" {...register("latitude", { valueAsNumber: true })} />
                                                            <input type="hidden" {...register("longitude", { valueAsNumber: true })} />
                                                        </div>
                                                    </div>

                                                </div>
                                            </div>

                                            {/* Media Section */}
                                            <div className="row align-items-start g-4 mb-lg-5 mb-4">
                                                <div className="col-xl-12 col-lg-12 col-md-12">
                                                    <div className="card rounded-3 shadow-sm">
                                                        <div className="card-header py-4 px-4">
                                                            <h4 className="fs-5 fw-medium"><BsImages className="text-primary me-2" />Media</h4>
                                                        </div>
                                                        <div className="card-body">
                                                            <div className="row">
                                                                <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12">
                                                                    <div className="form-group form-border">
                                                                        <label className="lableTitle">Media Type<span style={{ color: 'red' }}>*</span></label>
                                                                        <div className="selects">
                                                                            <Select
                                                                                placeholder="Select Media Type"
                                                                                options={mediaTypeOptions}
                                                                                className="Eventscategories form-control"
                                                                                menuPortalTarget={document.body}
                                                                                value={mediaTypeOptions.find(option => option.value === watch('mediaType'))}
                                                                                {...register('mediaType', { 
                                                                                    validate: {
                                                                                        required: (value) => validateRequiredTrimmed(value, 'Media Type')
                                                                                    }
                                                                                })}
                                                                                onChange={(selected: any) => {
                                                                                    if (selected) {
                                                                                        setValue('mediaType', selected.value, { shouldValidate: true });
                                                                                        setValue('media', '', { shouldValidate: true });
                                                                                        setErrorMessage('');
                                                                                    }
                                                                                }}
                                                                            />
                                                                        </div>
                                                                    </div>
                                                                </div>

                                                                <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12">
                                                                    <div className="form-group form-border position-relative">
                                                                        <label className="lableTitle">Main Media</label>
                                                                        <div className="d-flex align-items-center gap-3">
                                                                            <div className="flex-grow-1">
                                                                                <div className="custom-file">
                                                                                    <input
                                                                                        type="file"
                                                                                        id="mainMediaUpload"
                                                                                        className={`custom-file-input d-none ${errorMessage && errorMessage.includes('File size') || errorMessage && errorMessage.includes('Please select') ? 'is-invalid' : ''}`}
                                                                                        accept={watch('mediaType') === 'image' ? 'image/*' : 'video/*'}
                                                                                        onChange={async (e) => {
                                                                                            setSuccessMessage('');
                                                                                            setErrorMessage('');

                                                                                            if (e.target.files?.[0]) {
                                                                                                const file = e.target.files[0];
                                                                                                const scrollPosition = window.scrollY;
                                                                                                if (file.size > 10 * 1024 * 1024) {
                                                                                                    const sizeInMB = (file.size / (1024 * 1024)).toFixed(2);
                                                                                                    setErrorMessage(`File size (${sizeInMB} MB) exceeds 10 MB limit. Please choose a smaller file.`);
                                                                                                    e.target.value = '';
                                                                                                    setTimeout(() => {
                                                                                                        scrollToTop();
                                                                                                    }, 0);
                                                                                                    return;
                                                                                                }

                                                                                                // Validate file type
                                                                                                const isImage = file.type.startsWith('image/');
                                                                                                const isVideo = file.type.startsWith('video/');
                                                                                                const mediaType = watch('mediaType');

                                                                                                if ((mediaType === 'image' && !isImage) || (mediaType === 'video' && !isVideo)) {
                                                                                                    setErrorMessage(`Please select a ${mediaType} file. Current type: ${file.type}`);
                                                                                                    e.target.value = ''; // Clear the input

                                                                                                    // Restore scroll position after state update
                                                                                                    setTimeout(() => {
                                                                                                        scrollToTop();
                                                                                                    }, 0);
                                                                                                    return;
                                                                                                }

                                                                                                // All validations passed, proceed with upload
                                                                                                try {
                                                                                                    await handleFileUpload(file, (base64) => {
                                                                                                        setValue('media', base64, { shouldValidate: true });
                                                                                                        // setSuccessMessage(`${mediaType.charAt(0).toUpperCase() + mediaType.slice(1)} uploaded successfully!`);
                                                                                                    });
                                                                                                } catch (error) {
                                                                                                    console.error('Upload error:', error);
                                                                                                    // Error is already handled in handleFileUpload
                                                                                                }
                                                                                            }
                                                                                        }}
                                                                                    />
                                                                                    <label
                                                                                        htmlFor="mainMediaUpload"
                                                                                        className={`btn w-100 text-start ${errorMessage && (errorMessage.includes('File size') || errorMessage.includes('Please select')) ? 'btn-outline-danger border-danger' : 'btn-outline-secondary'}`}
                                                                                    >
                                                                                        {watch('media') ? 'Change Media' : 'Choose Media'}
                                                                                    </label>
                                                                                </div>
                                                                            </div>
                                                                            {watch('media') && (
                                                                                <div className="flex-shrink-0">
                                                                                    {watch('mediaType') === 'image' ? (
                                                                                        <img
                                                                                            src={watch('media')}
                                                                                            alt="Preview"
                                                                                            width="50"
                                                                                            height="50"
                                                                                            className="rounded border"
                                                                                        />
                                                                                    ) : (
                                                                                        <div className="rounded border p-1 bg-light position-relative">
                                                                                            <video
                                                                                                src={watch('media')}
                                                                                                width="50"
                                                                                                height="50"
                                                                                                className="object-fit-cover"
                                                                                            />
                                                                                            <div className="position-absolute top-50 start-50 translate-middle">
                                                                                                <BsPlayCircleFill className="text-white opacity-75" size={24} />
                                                                                            </div>
                                                                                        </div>
                                                                                    )}
                                                                                </div>
                                                                            )}
                                                                        </div>
                                                                        <small className="text-muted d-block mt-1">
                                                                            Maximum file size: 10 MB
                                                                        </small>
                                                                        {/* Inline error message for file upload */}
                                                                        {errorMessage && (errorMessage.includes('File size') || errorMessage.includes('Please select')) && (
                                                                            <div className="invalid-feedback d-block position-absolute" style={{ bottom: '-1.5rem' }}>
                                                                                {errorMessage}
                                                                            </div>
                                                                        )}
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Features Section */}
                                            <div className="row align-items-start g-4 mb-lg-5 mb-4">
                                                <div className="col-xl-12 col-lg-12 col-md-12">
                                                    <div className="card rounded-3 shadow-sm">
                                                        <div className="card-header py-4 px-4">
                                                            <h4 className="fs-5 fw-medium"><BsFeather className="text-primary me-2" />Features</h4>
                                                        </div>
                                                        <div className="card-body">
                                                            <div className="amenitiesFeatures">
                                                                <ul className="p-0 row align-items-start justify-content-start g-4">
                                                                    {eventFeatures.map((feature) => {
                                                                        const IconComponent = featureIcons[feature.featureName] || FaPlug;

                                                                        return (
                                                                            <li key={feature.id} className="col-xl-4 col-lg-4 col-md-4 col-sm-6">
                                                                                <div className="form-check">
                                                                                    <input
                                                                                        id={`feature_${feature.id}`}
                                                                                        className="form-check-input"
                                                                                        type="checkbox"
                                                                                        value={feature.id}
                                                                                        checked={watch('features')?.includes(feature.id)}
                                                                                        onChange={(e) => {
                                                                                            const isChecked = e.target.checked;
                                                                                            const currentFeatures = watch('features') || [];

                                                                                            if (isChecked) {
                                                                                                setValue('features', [...currentFeatures, feature.id], {
                                                                                                    shouldValidate: true
                                                                                                });
                                                                                            } else {
                                                                                                setValue('features', currentFeatures.filter(id => id !== feature.id), {
                                                                                                    shouldValidate: true
                                                                                                });
                                                                                            }
                                                                                        }}
                                                                                    />
                                                                                    <label htmlFor={`feature_${feature.id}`} className="form-check-label">
                                                                                        <IconComponent className="me-2" />
                                                                                        {feature.featureName}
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

                                            {/* Tickets Section */}
                                            <div className="row align-items-start g-4 mb-lg-5 mb-4">
                                                <div className="col-xl-12 col-lg-12 col-md-12">
                                                    <div className="card rounded-3 shadow-sm">
                                                        <div className="card-header py-4 px-4">
                                                            <h4 className="fs-5 fw-medium"><i className="bi bi-tags text-primary me-2"></i>Add Tickets</h4>
                                                        </div>
                                                        <div className="card-body">
                                                            <div className="row">
                                                                <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12">
                                                                    <div className="form-group form-border">
                                                                        <label className="lableTitle">Ticket Title</label>
                                                                        <input
                                                                            type="text"
                                                                            className="form-control rounded"
                                                                            placeholder="General Admission"
                                                                            name="title"
                                                                            value={currentTicket.title}
                                                                            onChange={handleTicketChange}
                                                                            minLength={3}
                                                                        />
                                                                        {currentTicket.title && currentTicket.title.length < 3 && (
                                                                            <small className="text-danger">Ticket title must be at least 3 characters</small>
                                                                        )}
                                                                    </div>
                                                                </div>
                                                                <div className="col-xl-4 col-lg-4 col-md-4 col-sm-12">
                                                                    <div className="form-group form-border">
                                                                        <label className="lableTitle">Tag/Description</label>
                                                                        <input
                                                                            type="text"
                                                                            className="form-control rounded"
                                                                            placeholder="Standing Access"
                                                                            name="tag"
                                                                            value={currentTicket.tag}
                                                                            onChange={handleTicketChange}
                                                                            minLength={3}
                                                                        />
                                                                        {currentTicket.tag && currentTicket.tag.length < 3 && (
                                                                            <small className="text-danger">Tag/Description must be at least 3 characters</small>
                                                                        )}
                                                                    </div>
                                                                </div>
                                                                <div className="col-xl-4 col-lg-4 col-md-4 col-sm-12">
                                                                    <div className="form-group form-border">
                                                                        <label className="lableTitle">Price</label>
                                                                        <input
                                                                            type="text"
                                                                            className="form-control rounded"
                                                                            placeholder="Enter Ticket Price"
                                                                            name="price"
                                                                            value={currentTicket.price}
                                                                            onChange={handleTicketChange}
                                                                            minLength={1}
                                                                        />
                                                                    </div>
                                                                </div>
                                                                <div className="col-xl-4 col-lg-4 col-md-4 col-sm-12">
                                                                    <div className="form-group form-border">
                                                                        <label className="lableTitle">Ticket Image</label>
                                                                        <div className="d-flex align-items-center gap-3">
                                                                            <div className="flex-grow-1">
                                                                                <div className="custom-file">
                                                                                    <input
                                                                                        type="file"
                                                                                        id="ticketImageUpload"
                                                                                        className="custom-file-input d-none"
                                                                                        accept="image/*"
                                                                                        onChange={async (e) => {
                                                                                            if (e.target.files?.[0]) {
                                                                                                await handleFileUpload(e.target.files[0], (base64) => {
                                                                                                    setCurrentTicket(prev => ({
                                                                                                        ...prev,
                                                                                                        image: base64
                                                                                                    }));
                                                                                                });
                                                                                            }
                                                                                        }}
                                                                                    />
                                                                                    <label
                                                                                        htmlFor="ticketImageUpload"
                                                                                        className="btn btn-outline-secondary w-100 text-start"
                                                                                    >
                                                                                        {currentTicket.image ? 'Change Image' : 'Choose Image'}
                                                                                    </label>
                                                                                </div>
                                                                            </div>
                                                                            {currentTicket.image && (
                                                                                <div className="flex-shrink-0">
                                                                                    <img
                                                                                        src={currentTicket.image}
                                                                                        alt="Preview"
                                                                                        width="50"
                                                                                        height="50"
                                                                                        className="rounded border"
                                                                                    />
                                                                                </div>
                                                                            )}
                                                                        </div>
                                                                        <small className="text-muted d-block mt-1">
                                                                            {currentTicket.image ? 'Image selected' : 'No image chosen'}
                                                                        </small>
                                                                    </div>
                                                                </div>

                                                                <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12">
                                                                    <div className="d-flex align-items-center justify-content-between gap-3">
                                                                        <div className="addItem">
                                                                            <button
                                                                                type="button"
                                                                                className="btn btn-sm btn-light-primary fw-medium rounded-pill"
                                                                                onClick={addTicket}
                                                                                disabled={!currentTicket.title || !currentTicket.price || currentTicket.title.length < 3}
                                                                            >
                                                                                <BsPlusCircle className="me-1" />Add Ticket
                                                                            </button>
                                                                        </div>
                                                                    </div>
                                                                </div>

                                                                {ticketFields.length > 0 && (
                                                                    <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12 mt-4">
                                                                        <h6>Added Tickets:</h6>
                                                                        <div className="table-responsive">
                                                                            <table className="table table-striped">
                                                                                <thead>
                                                                                    <tr>
                                                                                        <th>Ticket</th>
                                                                                        <th>Title</th>
                                                                                        <th>Description</th>
                                                                                        <th>Price</th>
                                                                                        <th>Action</th>
                                                                                    </tr>
                                                                                </thead>
                                                                                <tbody>
                                                                                    {ticketFields.map((ticket, index) => (
                                                                                        <tr key={ticket.id}>
                                                                                            <td>
                                                                                                {ticket.image && (
                                                                                                    <img src={ticket.image} alt={ticket.title} width="50" height="50" className="rounded" />
                                                                                                )}
                                                                                            </td>
                                                                                            <td>{ticket.title}</td>
                                                                                            <td>{ticket.tag}</td>
                                                                                            <td>{ticket.price}</td>
                                                                                            <td>
                                                                                                <button
                                                                                                    type="button"
                                                                                                    className="btn btn-sm btn-outline-danger"
                                                                                                    onClick={() => removeTicket(index)}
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

                                            {/* Gallery Images Section */}
                                            <div className="row align-items-start g-4 mb-lg-5 mb-4">
                                                <div className="col-xl-12 col-lg-12 col-md-12">
                                                    <div className="card rounded-3 shadow-sm">
                                                        <div className="card-header py-4 px-4">
                                                            <h4 className="fs-5 fw-medium"><BsImages className="text-primary me-2" />Gallery Images</h4>
                                                        </div>
                                                        <div className="card-body">
                                                            <div className="row">
                                                                <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12">
                                                                    <div className="form-group">
                                                                        <label className="lableTitle mb-2">Upload Gallery Images</label>

                                                                        <div className="border rounded p-3 bg-light">
                                                                            <div className="d-flex align-items-center gap-3">
                                                                                <div className="flex-grow-1">
                                                                                    <input
                                                                                        type="file"
                                                                                        id="galleryImagesUpload"
                                                                                        className="d-none"
                                                                                        multiple
                                                                                        accept="image/*"
                                                                                        onChange={async (e) => {
                                                                                            if (e.target.files) {
                                                                                                const files = Array.from(e.target.files);
                                                                                                const newImages: string[] = [];

                                                                                                for (const file of files) {
                                                                                                    try {
                                                                                                        const base64 = await convertImageToBase64(file);
                                                                                                        newImages.push(base64);
                                                                                                    } catch (error) {
                                                                                                        console.error('Error uploading gallery image:', error);
                                                                                                    }
                                                                                                }

                                                                                                const existingImages = watch('galleryImages') || [];
                                                                                                setValue('galleryImages', [...existingImages, ...newImages], { shouldValidate: true });
                                                                                            }
                                                                                        }}
                                                                                    />
                                                                                    <label
                                                                                        htmlFor="galleryImagesUpload"
                                                                                        className="btn btn-outline-primary mb-0"
                                                                                    >
                                                                                        <BsPlusCircle className="bi bi-tags text-primary me-2" />
                                                                                        Select Images
                                                                                    </label>
                                                                                </div>
                                                                                <small className="text-muted">
                                                                                    {(watch('galleryImages')?.length || 0)} images selected
                                                                                </small>
                                                                            </div>
                                                                            <small className="text-muted d-block mt-2">
                                                                                Supports JPG, PNG up to 5MB each
                                                                            </small>
                                                                        </div>

                                                                        {watch('galleryImages')?.length > 0 && (
                                                                            <div className="mt-4">
                                                                                <div className="d-flex flex-wrap gap-3">
                                                                                    {watch('galleryImages')?.map((image, index) => (
                                                                                        <div key={index} className="position-relative" style={{ width: '100px' }}>
                                                                                            <img
                                                                                                src={image}
                                                                                                alt={`Gallery preview ${index + 1}`}
                                                                                                className="img-thumbnail rounded"
                                                                                                style={{ width: '100px', height: '100px', objectFit: 'cover' }}
                                                                                            />
                                                                                            <button
                                                                                                type="button"
                                                                                                className="btn btn-sm btn-danger position-absolute top-0 end-0 m-1 p-1 rounded-circle"
                                                                                                onClick={() => {
                                                                                                    const updatedImages = [...(watch('galleryImages') || [])];
                                                                                                    updatedImages.splice(index, 1);
                                                                                                    setValue('galleryImages', updatedImages, { shouldValidate: true });
                                                                                                }}
                                                                                            >
                                                                                                <BsX size={16} />
                                                                                            </button>
                                                                                        </div>
                                                                                    ))}
                                                                                </div>
                                                                            </div>
                                                                        )}
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="row align-items-start g-4 mb-lg-5 mb-4">
                                                <div className="col-xl-12 col-lg-12 col-md-12 d-flex justify-content-between">

                                                    <button
                                                        type="button"
                                                        onClick={() => router.push('/new-business-register')}
                                                        className="btn btn-outline-secondary rounded-pill fw-medium"
                                                    >
                                                        <BsArrowLeftCircle className="me-2" /> Back
                                                    </button>
                                                    <button
                                                        type="button"
                                                        className="btn btn-primary rounded-pill fw-medium"
                                                        disabled={isSavingAsDraft || isSubmittingForApproval}
                                                        onClick={handleSubmit(handleSubmitForApproval)}
                                                    >
                                                        {isSubmittingForApproval
                                                            ? (isEditMode ? 'Updating...' : 'Submitting for Approval...')
                                                            : (isEditMode ? 'Update Event' : 'Submit for Approval')}
                                                        {!isSubmittingForApproval && <BsArrowRightCircle className="ms-2" />}
                                                    </button>

                                                </div>
                                            </div>
                                        </form>
                                    )}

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
    );
}