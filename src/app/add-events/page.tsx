'use client';
import React, { useState, ChangeEvent } from 'react'
import Link from 'next/link'
import dynamic from 'next/dynamic'
import { useForm, FieldError, FieldErrorsImpl, Merge, FieldValues, useFieldArray } from 'react-hook-form'
import AdminNavbar from '../components/navbar/admin-navbar'
import AdminSidebar from '../components/admin/admin-sidebar'
import ImageUplod from '../components/admin/image-uplod'
import { FaGlassCheers, FaMusic, FaUserFriends, FaCouch, FaBeer, FaUmbrellaBeach, FaBell, FaCocktail, FaStar, FaParking, FaMask, FaWifi, FaPlug } from 'react-icons/fa'
import { FaFile, FaHeart } from 'react-icons/fa6'
import { BsArrowRightCircle, BsFeather, BsGeoAlt, BsImages, BsPatchQuestionFill, BsPlusCircle, BsStopwatch, BsX } from 'react-icons/bs'
import BackToTop from '../components/back-to-top'
import { UseFormRegister, UseFormSetValue, UseFormWatch } from 'react-hook-form'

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

type ImageUploadProps<T extends FieldValues> = {
    register: UseFormRegister<T>;
    setValue: UseFormSetValue<T>;
    watch: UseFormWatch<T>;
};

type FormData = {
    title: string;
    organizer: string;
    description: string;
    date: string;
    time: string;
    location: string;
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

export default function EventAddListing() {
    const {
        register,
        handleSubmit,
        formState: { errors },
        control,
        setValue,
        watch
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

    const [submitting, setSubmitting] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');
    const [errorMessage, setErrorMessage] = useState('');
    const [currentTicket, setCurrentTicket] = useState<Ticket>({
        image: '',
        title: '',
        tag: '',
        price: ''
    });

    const Eventscategories: SelectOption[] = [
        { value: 'music', label: 'Music Concert' },
        { value: 'festival', label: 'Festival' },
        { value: 'sports', label: 'Sports Event' },
        { value: 'conference', label: 'Conference' },
        { value: 'exhibition', label: 'Exhibition' },
        { value: 'party', label: 'Party' },
        { value: 'theater', label: 'Theater' },
        { value: 'other', label: 'Other' },
    ];

    const EventEventstatusOptions: SelectOption[] = [
        { value: 'upcoming', label: 'Upcoming' },
        { value: 'ongoing', label: 'Ongoing' },
        { value: 'completed', label: 'Completed' },
    ];

    const mediaTypeOptions: SelectOption[] = [
        { value: 'image', label: 'Image' },
        { value: 'video', label: 'Video' },
    ];

    const EventallFeatures = [
        { value: 'welcome_drinks', label: 'Welcome Drinks', icon: FaGlassCheers },
        { value: 'live_dj', label: 'Live DJ', icon: FaMusic },
        { value: 'vip_lounge', label: 'VIP Lounge Access', icon: FaUserFriends },
        { value: 'reserved_seating', label: 'Reserved Seating', icon: FaCouch },
        { value: 'unlimited_bar', label: 'Unlimited Bar Access', icon: FaBeer },
        { value: 'rooftop', label: 'Rooftop Ambience', icon: FaUmbrellaBeach },
        { value: 'event_alerts', label: 'Event Alerts', icon: FaBell },
        { value: 'signature_cocktails', label: 'Signature Cocktails', icon: FaCocktail },
        { value: 'celebrity_appearances', label: 'Celebrity Appearances', icon: FaStar },
        { value: 'free_parking', label: 'Free Parking', icon: FaParking },
        { value: 'security', label: 'On-Site Security', icon: FaUserFriends },
        { value: 'emergency_exits', label: 'Emergency Exits', icon: FaBell },
        { value: 'first_aid', label: 'First Aid Available', icon: FaMask },
        { value: 'cctv', label: 'CCTV Surveillance', icon: FaWifi },
        { value: 'id_check', label: 'ID Check Required', icon: FaPlug }
    ];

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

    const onSubmit = async (data: FormData) => {
        try {
            setSubmitting(true);
            setSuccessMessage('');
            setErrorMessage('');

            console.log('Form data to be submitted:', data);
            setSuccessMessage('Event submitted successfully!');
        } catch (error) {
            console.error('Submission error:', error);
            setErrorMessage('Failed to submit event. Please try again.');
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
                                    <h2 className="fw-medium mb-0">Add Event</h2>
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
                                                            <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12">
                                                                <div className="form-group form-border">
                                                                    <label className="lableTitle">Event Title</label>
                                                                    <input
                                                                        type="text"
                                                                        className={`form-control rounded ${errors.title ? 'is-invalid' : ''}`}
                                                                        placeholder="Summer Music Festival"
                                                                        {...register('title', { required: 'Event title is required' })}
                                                                    />
                                                                    {renderError(errors.title)}
                                                                </div>
                                                            </div>
                                                            <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12">
                                                                <div className="form-group form-border">
                                                                    <label className="lableTitle">Organizer</label>
                                                                    <input
                                                                        type="text"
                                                                        className={`form-control rounded ${errors.organizer ? 'is-invalid' : ''}`}
                                                                        placeholder="Event Organizer Name"
                                                                        {...register('organizer', { required: 'Organizer is required' })}
                                                                    />
                                                                    {renderError(errors.organizer)}
                                                                </div>
                                                            </div>
                                                            <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12">
                                                                <div className="form-group form-border">
                                                                    <label className="lableTitle">Category</label>
                                                                    <div className="selects">
                                                                        <CustomSelect
                                                                            placeholder="Select Category"
                                                                            options={Eventscategories}
                                                                            className={`Eventscategories form-control ${errors.category ? 'is-invalid' : ''}`}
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
                                                            <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12">
                                                                <div className="form-group form-border">
                                                                    <label className="lableTitle">Status</label>
                                                                    <div className="selects">
                                                                        <CustomSelect
                                                                            placeholder="Select Status"
                                                                            options={EventEventstatusOptions}
                                                                            defaultValue={EventEventstatusOptions[0]}
                                                                            className={`Eventscategories form-control ${errors.status ? 'is-invalid' : ''}`}
                                                                            onChange={(selected: any) => {
                                                                                if (selected) {
                                                                                    setValue('status', selected.value as 'upcoming' | 'ongoing' | 'completed', { shouldValidate: true });
                                                                                }
                                                                            }}
                                                                        />
                                                                    </div>
                                                                </div>
                                                            </div>
                                                            <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12">
                                                                <div className="form-group form-border">
                                                                    <label className="lableTitle">Event Description</label>
                                                                    <textarea
                                                                        className={`form-control rounded ht-150 ${errors.description ? 'is-invalid' : ''}`}
                                                                        placeholder="Describe your event"
                                                                        {...register('description', {
                                                                            required: 'Description is required',
                                                                            minLength: {
                                                                                value: 50,
                                                                                message: 'Description should be at least 50 characters'
                                                                            }
                                                                        })}
                                                                    ></textarea>
                                                                    {renderError(errors.description)}
                                                                </div>
                                                            </div>
                                                            <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12">
                                                                <div className="form-check mt-3 ps-5">
                                                                    <input
                                                                        id="featured"
                                                                        className="form-check-input"
                                                                        type="checkbox"
                                                                        {...register('isFeatured')}
                                                                    />
                                                                    <label htmlFor="featured" className="form-check-label text-dark">Featured Event</label>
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
                                                        <h4 className="fs-5 fw-medium"><BsGeoAlt className="text-primary me-2" />Event Date & Location</h4>
                                                    </div>
                                                    <div className="card-body">
                                                        <div className="row">
                                                            <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12">
                                                                <div className="form-group form-border">
                                                                    <label className="lableTitle">Event Date</label>
                                                                    <input
                                                                        type="date"
                                                                        className={`form-control rounded ${errors.date ? 'is-invalid' : ''}`}
                                                                        {...register('date', { required: 'Event date is required' })}
                                                                    />
                                                                    {renderError(errors.date)}
                                                                </div>
                                                            </div>
                                                            <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12">
                                                                <div className="form-group form-border">
                                                                    <label className="lableTitle">Event Time</label>
                                                                    <input
                                                                        type="time"
                                                                        className={`form-control rounded ${errors.time ? 'is-invalid' : ''}`}
                                                                        {...register('time', { required: 'Event time is required' })}
                                                                    />
                                                                    {renderError(errors.time)}
                                                                </div>
                                                            </div>
                                                            <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12">
                                                                <div className="form-group form-border">
                                                                    <label className="lableTitle">Location</label>
                                                                    <input
                                                                        type="text"
                                                                        className={`form-control rounded ${errors.location ? 'is-invalid' : ''}`}
                                                                        placeholder="Event venue address"
                                                                        {...register('location', { required: 'Location is required' })}
                                                                    />
                                                                    {renderError(errors.location)}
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
                                                        <h4 className="fs-5 fw-medium"><BsImages className="text-primary me-2" />Media</h4>
                                                    </div>
                                                    <div className="card-body">
                                                        <div className="row">
                                                            <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12">
                                                                <div className="form-group form-border">
                                                                    <label className="lableTitle">Media Type</label>
                                                                    <div className="selects">
                                                                        <CustomSelect
                                                                            placeholder="Select Media Type"
                                                                            options={mediaTypeOptions}
                                                                            defaultValue={mediaTypeOptions[0]}
                                                                            className="Eventscategories form-control"
                                                                            onChange={(selected: any) => {
                                                                                if (selected) {
                                                                                    setValue('mediaType', selected.value as 'image' | 'video', { shouldValidate: true });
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
                                                                                    onChange={(e) => {
                                                                                        if (e.target.files && e.target.files[0]) {
                                                                                            const file = e.target.files[0];
                                                                                            const reader = new FileReader();
                                                                                            reader.onloadend = () => {
                                                                                                setValue('media', reader.result as string, { shouldValidate: true });
                                                                                            };
                                                                                            if (watch('mediaType') === 'image') {
                                                                                                reader.readAsDataURL(file);
                                                                                            } else {
                                                                                                setValue('media', URL.createObjectURL(file), { shouldValidate: true });
                                                                                            }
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
                                                                                    <div className="rounded border p-1 bg-light">
                                                                                        <BsImages className="text-muted" size={40} />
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

                                        <div className="row align-items-start g-4 mb-lg-5 mb-4">
                                            <div className="col-xl-12 col-lg-12 col-md-12">
                                                <div className="card rounded-3 shadow-sm">
                                                    <div className="card-header py-4 px-4">
                                                        <h4 className="fs-5 fw-medium"><BsFeather className="text-primary me-2" />Features</h4>
                                                    </div>
                                                    <div className="card-body">
                                                        <div className="amenitiesFeatures">
                                                            <ul className="p-0 row align-items-start justify-content-start g-4">
                                                                {EventallFeatures.map((feature, index) => (
                                                                    <li key={index} className="col-xl-4 col-lg-4 col-md-4 col-sm-6">
                                                                        <div className="form-check">
                                                                            <input
                                                                                id={`feature_${feature.value}`}
                                                                                className="form-check-input"
                                                                                type="checkbox"
                                                                                value={feature.value}
                                                                                {...register('features')}
                                                                            />
                                                                            <label htmlFor={`feature_${feature.value}`} className="form-check-label">
                                                                                <feature.icon className="me-2" />
                                                                                {feature.label}
                                                                            </label>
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
                                                                                    onChange={(e) => {
                                                                                        if (e.target.files && e.target.files[0]) {
                                                                                            const file = e.target.files[0];
                                                                                            const reader = new FileReader();
                                                                                            reader.onloadend = () => {
                                                                                                setCurrentTicket(prev => ({
                                                                                                    ...prev,
                                                                                                    image: reader.result as string
                                                                                                }));
                                                                                            };
                                                                                            reader.readAsDataURL(file);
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
                                                                                    onChange={(e) => {
                                                                                        if (e.target.files) {
                                                                                            const files = Array.from(e.target.files);
                                                                                            const readers = files.map(file => {
                                                                                                const reader = new FileReader();
                                                                                                return new Promise<string>((resolve) => {
                                                                                                    reader.onloadend = () => {
                                                                                                        resolve(reader.result as string);
                                                                                                    };
                                                                                                    reader.readAsDataURL(file);
                                                                                                });
                                                                                            });

                                                                                            Promise.all(readers).then((results) => {
                                                                                                setValue('galleryImages', [...(watch('galleryImages') || []), ...results], {
                                                                                                    shouldValidate: true
                                                                                                });
                                                                                            });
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
                                                                                {watch('galleryImages')?.length || 0} images selected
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
                                            <div className="col-xl-12 col-lg-12 col-md-12">
                                                <button
                                                    type="submit"
                                                    className="btn btn-primary rounded-pill fw-medium"
                                                    disabled={submitting}
                                                >
                                                    {submitting ? 'Submitting...' : 'Publish Event'}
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
    );
}