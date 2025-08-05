'use client';
import React, { useState, ChangeEvent, useEffect, Suspense } from 'react'
import Link from 'next/link'
import dynamic from 'next/dynamic'
import { useForm, FieldError, FieldErrorsImpl, Merge, FieldValues, useFieldArray } from 'react-hook-form'
import AdminNavbar from '../components/navbar/admin-navbar'
import AdminSidebar from '../components/admin/admin-sidebar'
import { FaGlassCheers, FaMusic, FaUserFriends, FaCouch, FaBeer, FaUmbrellaBeach, FaBell, FaCocktail, FaStar, FaParking, FaMask, FaWifi, FaPlug } from 'react-icons/fa'
import { FaFile, FaHeart } from 'react-icons/fa6'
import { BsArrowRightCircle, BsFeather, BsGeoAlt, BsImages, BsPatchQuestionFill, BsPlayCircleFill, BsPlusCircle, BsStopwatch, BsX } from 'react-icons/bs'
import BackToTop from '../components/back-to-top'
import adminServices from '../services/admin-services';
import { useRouter, useParams, useSearchParams } from 'next/navigation';
import { convertImageToBase64 } from '../utils/fileUtils';
import SweetAlertService from '../services/SweetAlertService';

const CustomSelect = dynamic(
    () => import('react-select').then(mod => {
        const customStyles = {
            control: (provided: any) => ({
                ...provided,
                minHeight: '38px',
            }),
            menu: (provided: any) => ({
                ...provided,
                zIndex: 9999,
            }),
            menuPortal: (base: any) => ({
                ...base,
                zIndex: 9999,
            }),
        };

        return function Select({ options, ...props }: any) {
            return (
                <mod.default
                    {...props}
                    options={options}
                    styles={customStyles}
                    menuPortalTarget={typeof document !== 'undefined' ? document.body : null}
                    menuPosition="fixed"
                    instanceId={Math.random().toString(36).substring(2, 9)}
                    classNamePrefix="react-select"
                />
            );
        };
    }),
    {
        ssr: false,
        loading: () => <div className="w-full h-[38px] bg-primary-100 rounded animate-pulse" />
    }
);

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
    mediaType: 'image' | 'video';
    tickets: Ticket[];
    features: string[];
    galleryImages: string[];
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


    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        control,
        setValue,
        watch,
        reset,
    } = useForm<FormData>({
        defaultValues: {
            tickets: [],
            features: [],
            galleryImages: [],
            status: 'upcoming',
            isFeatured: false,
            mediaType: 'image'
        }
    });

    const { fields: ticketFields, append: appendTicket, remove: removeTicket } = useFieldArray({
        control,
        name: "tickets"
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

    const EventEventstatusOptions: SelectOption[] = [
        { value: 'upcoming', label: 'Upcoming' },
        { value: 'ongoing', label: 'Ongoing' },
        { value: 'completed', label: 'Completed' },
    ];

    const mediaTypeOptions: SelectOption[] = [
        { value: 'image', label: 'Image' },
        { value: 'video', label: 'Video' },
    ];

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
                            tickets: eventData.getTicketLists || [],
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
            const base64 = await convertImageToBase64(file);
            setter(base64);
        } catch (error) {
            console.error('Error uploading file:', error);
            setErrorMessage('Failed to upload file. Please try again.');
        }
    };

    const onSubmit = async (data: FormData) => {
        debugger;
        try {
            setSuccessMessage('');
            setErrorMessage('');
            console.log('Submitting data =>', data);

            const eventData: any = {
                ...data,
                ...(isEditMode && eventId ? { id: eventId } : {}),
            };

            console.log('Submitting eventData', eventData);

            let response;
            if (isEditMode && eventId) {
                response = await adminServices.updateEvent(eventData);
            } else {
                response = await adminServices.createEvent(eventData);
            }

            debugger;
            if (response?.isSuccessful) {
                SweetAlertService.success({ message: response.messageDetail?.message });
                router.push('/event-list');
            }
        } catch (error: any) {
            console.error('Submission error:', error);
            const message = error.response?.data?.message || 'Failed to submit event. Please try again.';
            setErrorMessage(message);
        }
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
            <AdminNavbar />

            <section className="p-0">
                <div className="container-fluid p-0">
                    <div className="row user-dashboard g-0">
                        <AdminSidebar />
                        <div className="col-xl-10 col-lg-9 col-md-12 pt-lg-0 pt-5">
                            <div className="user-dashboard-box bg-light">
                                <div className="dashHeader p-xl-5 p-4 pb-xl-0 pb-0 py-lg-0 py-5">
                                    <h2 className="fw-medium mb-0">
                                        {isEditMode ? 'Edit Event' : 'Add Event'}
                                    </h2>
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

                                    {loading ? (
                                        <div className="text-center py-5">
                                            <div className="spinner-border text-primary" role="status">
                                                <span className="visually-hidden">Loading...</span>
                                            </div>
                                            <p className="mt-2">Loading event data...</p>
                                        </div>
                                    ) : (
                                        <form onSubmit={handleSubmit(onSubmit)}>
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
                                                                            {...register('title', { required: 'Event title is required.' })}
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
                                                                            {...register('organizer', { required: 'Organizer is required.' })}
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
                                                                                required: 'Email is required.',
                                                                                pattern: {
                                                                                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                                                                    message: 'Invalid email address'
                                                                                }
                                                                            })}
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
                                                                                required: 'Mobile Number is required.',
                                                                                pattern: {
                                                                                    value: /^[0-9]{7,15}$/,
                                                                                    message: 'Invalid Mobile number.'
                                                                                },
                                                                                maxLength: {
                                                                                    value: 10,
                                                                                    message: 'Mobile number cannot exceed 10 digits.'
                                                                                },
                                                                                minLength: {
                                                                                    value: 10,
                                                                                    message: 'Mobile number must be 10 digits.'
                                                                                }
                                                                            })}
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
                                                                                required: 'Social Media URL is required.',
                                                                                pattern: {
                                                                                    value: /^(https?:\/\/)?(www\.)?[a-z0-9\-]+\.[a-z]{2,}(\/\S*)?$/i,
                                                                                    message: 'Invalid URL format'
                                                                                }
                                                                            })}
                                                                        />
                                                                        {renderError(errors.socialMediaURL)}
                                                                    </div>
                                                                </div>

                                                                <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12">
                                                                    <div className="form-group form-border">
                                                                        <label className="lableTitle">Event's Category<span style={{ color: 'red' }}>*</span></label>
                                                                        <div className="selects">
                                                                            <CustomSelect
                                                                                placeholder="Select Category"
                                                                                options={eventCategories}
                                                                                className={`Eventscategories form-control ${errors.category ? 'is-invalid' : ''}`}
                                                                                value={eventCategories.find(option => option.value === watch('category'))}
                                                                                {...register('category', { required: `Event's Category is required.` })}
                                                                                onChange={(selected: any) => {
                                                                                    if (selected) {
                                                                                        setValue('category', selected.value, { shouldValidate: true });
                                                                                    }
                                                                                }}
                                                                            />
                                                                            {renderError(errors.category)}
                                                                        </div>
                                                                    </div>
                                                                </div>

                                                                {/* <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12">
                                                                    <div className="form-group form-border">
                                                                        <label className="lableTitle">Status</label>
                                                                        <div className="selects">
                                                                            <CustomSelect
                                                                                placeholder="Select Status"
                                                                                options={EventEventstatusOptions}
                                                                                className={`Eventscategories form-control ${errors.status ? 'is-invalid' : ''}`}
                                                                                value={EventEventstatusOptions.find(option => option.value === watch('status'))}
                                                                                onChange={(selected: any) => {
                                                                                    if (selected) {
                                                                                        setValue('status', selected.value as 'upcoming' | 'ongoing' | 'completed', {
                                                                                            shouldValidate: true
                                                                                        });
                                                                                    }
                                                                                }}
                                                                            />
                                                                        </div>
                                                                    </div>
                                                                </div> */}
                                                                <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12">
                                                                    <div className="form-group form-border">
                                                                        <label className="lableTitle">Event's Description<span style={{ color: 'red' }}>*</span></label>
                                                                        <textarea
                                                                            className={`form-control rounded ht-150 ${errors.description ? 'is-invalid' : ''}`}
                                                                            placeholder="Describe your event"
                                                                            {...register('description', {
                                                                                required: `Event's Description is required.`,
                                                                                minLength: {
                                                                                    value: 50,
                                                                                    message: `Event's Description should be at least 50 characters`
                                                                                }
                                                                            })}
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

                                            {/* Date & Location Section */}
                                            <div className="row align-items-start g-4 mb-lg-5 mb-4">
                                                <div className="col-xl-12 col-lg-12 col-md-12">
                                                    <div className="card rounded-3 shadow-sm">
                                                        <div className="card-header py-4 px-4">
                                                            <h4 className="fs-5 fw-medium"><BsGeoAlt className="text-primary me-2" />Event Date & Location</h4>
                                                        </div>
                                                        <div className="card-body">
                                                            <div className="row">
                                                                <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12">
                                                                    <div className="form-group form-border">
                                                                        <label className="lableTitle">Event Date<span style={{ color: 'red' }}>*</span></label>
                                                                        <input
                                                                            type="date"
                                                                            className={`form-control rounded ${errors.date ? 'is-invalid' : ''}`}
                                                                            {...register('date', { required: 'Event date is required.' })}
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
                                                                            {...register('time', { required: 'Event time is required.' })}
                                                                        />
                                                                        {renderError(errors.time)}
                                                                    </div>
                                                                </div>
                                                                <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12">
                                                                    <div className="form-group form-border">
                                                                        <label className="lableTitle">Location<span style={{ color: 'red' }}>*</span></label>
                                                                        <input
                                                                            type="text"
                                                                            className={`form-control rounded ${errors.location ? 'is-invalid' : ''}`}
                                                                            placeholder="Event venue address"
                                                                            {...register('location', { required: 'Location is required.' })}
                                                                        />
                                                                        {renderError(errors.location)}
                                                                    </div>
                                                                </div>

                                                                <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12">
                                                                    <div className="form-group form-border">
                                                                        <label className="lableTitle">Longitude<span style={{ color: 'red' }}>*</span></label>
                                                                        <input
                                                                            type="number"
                                                                            step="any"
                                                                            className={`form-control rounded ${errors.longitude ? 'is-invalid' : ''}`}
                                                                            placeholder="Longitude"
                                                                            {...register('longitude', {
                                                                                required: 'Longitude is required.',
                                                                                valueAsNumber: true
                                                                            })}
                                                                        />
                                                                        {renderError(errors.longitude)}
                                                                    </div>
                                                                </div>

                                                                <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12">
                                                                    <div className="form-group form-border">
                                                                        <label className="lableTitle">Latitude<span style={{ color: 'red' }}>*</span></label>
                                                                        <input
                                                                            type="number"
                                                                            step="any"
                                                                            className={`form-control rounded ${errors.latitude ? 'is-invalid' : ''}`}
                                                                            placeholder="Latitude"
                                                                            {...register('latitude', {
                                                                                required: 'Latitude is required.',
                                                                                valueAsNumber: true
                                                                            })}
                                                                        />
                                                                        {renderError(errors.latitude)}
                                                                    </div>
                                                                </div>


                                                            </div>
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
                                                                            <CustomSelect
                                                                                placeholder="Select Media Type"
                                                                                options={mediaTypeOptions}
                                                                                className="Eventscategories form-control"
                                                                                value={mediaTypeOptions.find(option => option.value === watch('mediaType'))}
                                                                                {...register('mediaType', { required: 'Media Type is required.' })}
                                                                                onChange={(selected: any) => {
                                                                                    if (selected) {
                                                                                        setValue('mediaType', selected.value, { shouldValidate: true });
                                                                                        // Clear media when changing type
                                                                                        setValue('media', '', { shouldValidate: true });
                                                                                    }
                                                                                }}
                                                                            />
                                                                        </div>
                                                                    </div>
                                                                </div>

                                                                <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12">
                                                                    <div className="form-group form-border">
                                                                        <label className="lableTitle">Main Media</label>
                                                                        <div className="d-flex align-items-center gap-3">
                                                                            <div className="flex-grow-1">
                                                                                <div className="custom-file">
                                                                                    <input
                                                                                        type="file"
                                                                                        id="mainMediaUpload"
                                                                                        className="custom-file-input d-none"
                                                                                        accept={watch('mediaType') === 'image' ? 'image/*' : 'video/*'}
                                                                                        onChange={async (e) => {
                                                                                            if (e.target.files?.[0]) {
                                                                                                await handleFileUpload(e.target.files[0], (base64) => {
                                                                                                    setValue('media', base64, { shouldValidate: true });
                                                                                                });
                                                                                            }
                                                                                        }}
                                                                                    />
                                                                                    <label
                                                                                        htmlFor="mainMediaUpload"
                                                                                        className="btn btn-outline-secondary w-100 text-start"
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
                                                                            {watch('media') ?
                                                                                (watch('mediaType') === 'image' ? 'Image selected' : 'Video selected')
                                                                                : 'No media chosen'}
                                                                        </small>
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
                                                                        />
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
                                                                        />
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
                                                                                disabled={!currentTicket.title || !currentTicket.price}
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

                                            {/* Submit Button */}
                                            <div className="row align-items-start g-4 mb-lg-5 mb-4">
                                                <div className="col-xl-12 col-lg-12 col-md-12">
                                                    <button
                                                        type="submit"
                                                        className="btn btn-primary rounded-pill fw-medium"
                                                        disabled={isSubmitting}
                                                    >
                                                        {isSubmitting
                                                            ? (isEditMode ? 'Updating...' : 'Submitting...')
                                                            : (isEditMode ? 'Update Event' : 'Publish Event')}
                                                        {!isSubmitting && <BsArrowRightCircle className="ms-2" />}
                                                    </button>
                                                </div>
                                            </div>
                                        </form>
                                    )}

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
    );
}