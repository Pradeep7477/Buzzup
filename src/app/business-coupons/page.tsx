'use client'
import React, { useState, ChangeEvent, useEffect, useRef } from 'react'
import Link from 'next/link'
import { useForm } from 'react-hook-form'
import AdminNavbar from '../components/navbar/admin-navbar'
import AdminSidebar from '../components/admin/admin-sidebar'
import adminServices from '../services/admin-services';
import { FaHeart } from 'react-icons/fa6'
import { BsArrowLeftCircle, BsArrowRightCircle, BsX, BsChevronDown, BsSearch } from 'react-icons/bs'
import BackToTop from '../components/back-to-top'
import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import SweetAlertService from '../services/SweetAlertService';

export interface UserType {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
}

type FormData = {
    businessId: string;
    title: string;
    description: string;
    discountType: string;
    discountValue: number;
    couponImage?: string;
    maxDiscountAmount?: number;
    minOrderAmount?: number;
    validFrom: string;
    validUntil: string;
    statusId?: string;
    maxRedemptionCount?: number;
    isPrivate: number; // Changed from boolean to number for form
    // userId: string[];
};

type ImageUploadFieldProps = {
    id: string;
    label: string;
    value: string;
    onChange: (value: string) => void;
    error?: string;
    disabled?: boolean;
};

const ImageUploadField: React.FC<ImageUploadFieldProps> = ({ id, label, value, onChange, error, disabled = false }) => {
    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (disabled) return;

        const file = e.target.files?.[0];
        if (file) {
            // Validate file type
            if (!file.type.startsWith('image/')) {
                SweetAlertService.error('Please select a valid image file');
                return;
            }

            // Validate file size (max 5MB)
            if (file.size > 5 * 1024 * 1024) {
                SweetAlertService.error('Image size should be less than 5MB');
                return;
            }

            const reader = new FileReader();
            reader.onloadend = () => {
                onChange(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleRemove = () => {
        if (disabled) return;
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
                            className={`custom-file-input d-none ${error ? 'is-invalid' : ''}`}
                            accept="image/*"
                            onChange={handleFileChange}
                            disabled={disabled}
                        />
                        <label
                            htmlFor={id}
                            className={`btn btn-outline-secondary w-100 text-start ${error ? 'border-danger' : ''} ${disabled ? 'disabled' : ''}`}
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
                        {!disabled && (
                            <button
                                type="button"
                                className="btn btn-sm btn-danger position-absolute top-0 end-0 p-0"
                                style={{ transform: 'translate(50%, -50%)' }}
                                onClick={handleRemove}
                            >
                                <BsX size={16} />
                            </button>
                        )}
                    </div>
                )}
            </div>
            <small className="text-muted d-block mt-1">
                {value ? 'Image selected' : 'No image chosen'}
            </small>
            {error && <div className="invalid-feedback d-block">{error}</div>}
        </div>
    );
};

// Custom Checkbox Dropdown Component
interface UserDropdownProps {
    users: UserType[];
    selectedUserIds: string[];
    onUserChange: (userIds: string[]) => void;
}

const UserDropdown: React.FC<UserDropdownProps> = ({ users, selectedUserIds, onUserChange }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const dropdownRef = useRef<HTMLDivElement>(null);

    // Filter users based on search term
    const filteredUsers = users.filter(user =>
        `${user.firstName} ${user.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Handle checkbox change
    const handleCheckboxChange = (userId: string) => {
        const isSelected = selectedUserIds.includes(userId);
        if (isSelected) {
            onUserChange(selectedUserIds.filter(id => id !== userId));
        } else {
            onUserChange([...selectedUserIds, userId]);
        }
    };

    // Select all users
    const handleSelectAll = () => {
        if (selectedUserIds.length === filteredUsers.length) {
            onUserChange([]);
        } else {
            const allUserIds = filteredUsers.map(user => user.id);
            onUserChange(allUserIds);
        }
    };

    // Clear all selections
    const handleClearAll = () => {
        onUserChange([]);
    };

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
                setSearchTerm('');
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Get display text for selected users
    const getDisplayText = () => {
        if (selectedUserIds.length === 0) {
            return "Select users...";
        }
        if (selectedUserIds.length === 1) {
            const user = users.find(u => u.id === selectedUserIds[0]);
            return user ? `${user.firstName} ${user.lastName}` : "1 user selected";
        }
        return `${selectedUserIds.length} users selected`;
    };

    return (
        <div className="position-relative" ref={dropdownRef}>
            <div
                className="form-control rounded d-flex align-items-center justify-content-between cursor-pointer"
                onClick={() => setIsOpen(!isOpen)}
                style={{
                    cursor: 'pointer',
                    minHeight: '38px',
                    padding: '6px 12px',
                    border: '1px solid #ced4da',
                    backgroundColor: '#fff'
                }}
            >
                <span className="text-truncate">{getDisplayText()}</span>
                <BsChevronDown className={`ms-2 ${isOpen ? 'rotate-180' : ''}`} />
            </div>

            {isOpen && (
                <div
                    className="position-absolute start-0 end-0 mt-1 bg-white border rounded shadow-lg"
                    style={{
                        maxHeight: '350px',
                        overflow: 'hidden',
                        boxShadow: '0 0.5rem 1rem rgba(0, 0, 0, 0.15)',
                        zIndex: 9999
                    }}
                >
                    {/* Search Input */}
                    <div className="p-2 border-bottom">
                        <div className="input-group">
                            <span className="input-group-text bg-light border-0">
                                <BsSearch />
                            </span>
                            <input
                                type="text"
                                className="form-control border-0"
                                placeholder="Search users by name or email..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                onClick={(e) => e.stopPropagation()}
                                autoFocus
                            />
                        </div>
                    </div>

                    {/* Select All / Clear All Buttons */}
                    <div className="d-flex justify-content-between p-2 border-bottom bg-light">
                        <button
                            type="button"
                            className="btn btn-sm btn-outline-primary py-1 px-2"
                            onClick={(e) => {
                                e.stopPropagation();
                                handleSelectAll();
                            }}
                        >
                            {selectedUserIds.length === filteredUsers.length ? 'Deselect All' : 'Select All'}
                        </button>
                        <button
                            type="button"
                            className="btn btn-sm btn-outline-secondary py-1 px-2"
                            onClick={(e) => {
                                e.stopPropagation();
                                handleClearAll();
                            }}
                        >
                            Clear All
                        </button>
                    </div>

                    {/* Users List */}
                    <div style={{
                        maxHeight: '250px',
                        overflowY: 'auto',
                        minHeight: '100px'
                    }}>
                        {filteredUsers.length === 0 ? (
                            <div className="p-3 text-center text-muted">
                                {searchTerm ? 'No users found matching your search' : 'No users available'}
                            </div>
                        ) : (
                            filteredUsers.map(user => {
                                const isSelected = selectedUserIds.includes(user.id);
                                return (
                                    <div
                                        key={user.id}
                                        className={`d-flex align-items-center p-2 border-bottom ${isSelected ? 'bg-light' : ''}`}
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            handleCheckboxChange(user.id);
                                        }}
                                        style={{
                                            cursor: 'pointer',
                                            transition: 'background-color 0.2s'
                                        }}
                                    >
                                        <div className="form-check m-0">
                                            <input
                                                type="checkbox"
                                                className="form-check-input me-2"
                                                id={`user-${user.id}`}
                                                checked={isSelected}
                                                onChange={(e) => {
                                                    e.stopPropagation();
                                                    handleCheckboxChange(user.id);
                                                }}
                                                onClick={(e) => e.stopPropagation()}
                                            />
                                            <label className="form-check-label" htmlFor={`user-${user.id}`}>
                                                <div className="fw-medium">{user.firstName} {user.lastName}</div>
                                                <div className="text-muted small">{user.email}</div>
                                            </label>
                                        </div>
                                    </div>
                                );
                            })
                        )}
                    </div>

                    {/* Selected Count */}
                    {selectedUserIds.length > 0 && (
                        <div className="p-2 border-top bg-light text-center small">
                            <span className="text-primary fw-medium">{selectedUserIds.length}</span> user{selectedUserIds.length !== 1 ? 's' : ''} selected
                        </div>
                    )}
                </div>
            )}

            {/* Add CSS for rotation */}
            <style jsx>{`
                .rotate-180 {
                    transform: rotate(180deg);
                    transition: transform 0.2s;
                }
            `}</style>
        </div>
    );
};

export default function BusinessCouponsManagement() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <BusinessCouponsManagementContent />
        </Suspense>
    );
}

function BusinessCouponsManagementContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const id = searchParams.get('id');
    const couponId = searchParams.get('couponId');
    const businessId = searchParams.get('businessId');
    const businessNameParam = searchParams.get('businessName');

    const [users, setUsers] = useState<UserType[]>([]);
    const [businessName, setBusinessName] = useState<string>('');
    const [isLoading, setIsLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [isEditMode, setIsEditMode] = useState(false);
    const [couponData, setCouponData] = useState<any>(null);

    const {
        register,
        handleSubmit,
        setValue,
        watch,
        formState: { errors },
        reset,
    } = useForm<FormData>({
        defaultValues: {
            businessId: '',
            title: '',
            description: '',
            discountType: 'percentage',
            discountValue: 0,
            validFrom: new Date().toISOString().split('T')[0],
            validUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            minOrderAmount: 0,
            maxDiscountAmount: 0,
            maxRedemptionCount: 0,
            couponImage: '',
            isPrivate: 0, // Default to 0 (Public)
            // userId: [],
        }
    });

    const watchedValues = watch();

    const handleCouponImageChange = (image: string) => {
        setValue('couponImage', image);
    };

    // const handleUserChange = (selectedValues: string[]) => {
    //     setValue('userId', selectedValues);
    // };

    useEffect(() => {
        const fetchInitialData = async () => {
            try {
                // Determine if we're in edit mode
                const editMode = !!couponId && !!businessId;
                setIsEditMode(editMode);

                let targetBusinessId = id;
                if (editMode) {
                    targetBusinessId = businessId;
                }

                if (!targetBusinessId) {
                    SweetAlertService.error('Business ID is required');
                    router.push('/bussiness-list');
                    return;
                }

                // Set businessId in form
                setValue('businessId', targetBusinessId);

                // Fetch active users and business details in parallel
                const [activeUsersResponse, businessDetails] = await Promise.all([
                    adminServices.getAllActiveUser(targetBusinessId), // this will remove targetBusinessId
                    adminServices.getBusinessDetailsById(targetBusinessId)
                ]);

                // Set user options
                if (activeUsersResponse?.isSuccessful && activeUsersResponse.data) {
                    setUsers(activeUsersResponse.data.map((user: any) => ({
                        id: user.id,
                        firstName: user.firstName,
                        lastName: user.lastName,
                        email: user.email
                    })));
                }

                // Set business name
                if (businessNameParam) {
                    setBusinessName(decodeURIComponent(businessNameParam));
                } else if (businessDetails) {
                    setBusinessName(businessDetails.name || 'Business');
                }

                // If in edit mode, fetch coupon details
                if (editMode && couponId) {
                    const couponDetails = await adminServices.getCouponDetailsById(couponId);
                    if (couponDetails) {
                        setCouponData(couponDetails);

                        // Pre-fill form with coupon data
                        // Convert boolean to number for form
                        const isPrivateValue = couponDetails.isPrivate ? 1 : 0;

                        reset({
                            businessId: targetBusinessId,
                            title: couponDetails.title || '',
                            description: couponDetails.description || '',
                            discountType: couponDetails.discountType || 'percentage',
                            discountValue: couponDetails.discountValue || 0,
                            couponImage: couponDetails.couponImage || '',
                            maxDiscountAmount: couponDetails.maxDiscountAmount || 0,
                            minOrderAmount: couponDetails.minOrderAmount || 0,
                            maxRedemptionCount: couponDetails.maxRedemptionCount || 0,
                            validFrom: couponDetails.validFrom ? new Date(couponDetails.validFrom).toISOString().split('T')[0] : new Date().toISOString().split('T')[0],
                            validUntil: couponDetails.validUntil ? new Date(couponDetails.validUntil).toISOString().split('T')[0] : new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
                            isPrivate: isPrivateValue,
                            // userId: couponDetails.userId || [],
                        });
                    }
                }
            } catch (error) {
                console.error('Failed to load data:', error);
                SweetAlertService.error('Failed to load data');
            } finally {
                setIsLoading(false);
            }
        };

        fetchInitialData();
    }, [id, couponId, businessId, businessNameParam, router, reset, setValue]);

    const onSubmit = async (data: FormData) => {
        try {
            const targetBusinessId = isEditMode ? businessId : id;

            if (!targetBusinessId) {
                SweetAlertService.error('Business ID is required');
                return;
            }

            setSubmitting(true);

            // Convert number to boolean for payload
            const isPrivateBoolean = data.isPrivate === 1 ? true : false;

            // Prepare user IDs based on privacy setting
            // const userIds = isPrivateBoolean ? data.userId : [];

            if (isEditMode && couponId) {
                // Update existing coupon
                const payload = {
                    id: couponId,
                    businessId: targetBusinessId,
                    title: data.title.trim(),
                    description: data.description.trim(),
                    discountType: data.discountType,
                    discountValue: data.discountValue,
                    couponImage: data.couponImage || '',
                    maxDiscountAmount: data.maxDiscountAmount,
                    minOrderAmount: data.minOrderAmount,
                    maxRedemptionCount: data.maxRedemptionCount,
                    validFrom: data.validFrom,
                    validUntil: data.validUntil,
                    isPrivate: isPrivateBoolean, // Use converted boolean
                    // userId: userIds,
                    statusId: '68d50db3822cbda3c5786d74',
                };

                const response = await adminServices.updateCouponOnBusiness(payload);

                if (response?.isSuccessful) {
                    SweetAlertService.success({
                        message: response.messageDetail?.message || 'Coupon updated successfully'
                    });
                    router.push('/coupon-list');
                } else {
                    SweetAlertService.error(response?.messageDetail?.message || 'Failed to update coupon');
                }
            } else {
                // Add new coupon
                const payload = {
                    businessId: targetBusinessId,
                    title: data.title.trim(),
                    description: data.description.trim(),
                    discountType: data.discountType,
                    discountValue: data.discountValue,
                    couponImage: data.couponImage || '',
                    maxDiscountAmount: data.maxDiscountAmount,
                    minOrderAmount: data.minOrderAmount,
                    maxRedemptionCount: data.maxRedemptionCount,
                    validFrom: data.validFrom,
                    validUntil: data.validUntil,
                    isPrivate: isPrivateBoolean, // Use converted boolean
                    // userId: userIds,
                    statusId: '68d50db3822cbda3c5786d74',
                };

                const response = await adminServices.AddCouponOnBusiness(payload);

                if (response?.isSuccessful) {
                    SweetAlertService.success({
                        message: response.messageDetail?.message || 'Coupon added successfully'
                    });
                    router.push('/coupon-list');
                } else {
                    SweetAlertService.error(response?.messageDetail?.message || 'Failed to add coupon');
                }
            }
        } catch (error) {
            console.error('Submission error:', error);
            SweetAlertService.error('An error occurred while submitting the coupon');
        } finally {
            setSubmitting(false);
        }
    };

    const validationRules = {
        title: {
            required: 'Title is required',
            minLength: {
                value: 3,
                message: 'Title must be at least 3 characters long',
            },
            maxLength: {
                value: 100,
                message: 'Title must not exceed 100 characters',
            },
        },
        description: {
            required: 'Description is required',
            minLength: {
                value: 10,
                message: 'Description must be at least 10 characters long',
            },
            maxLength: {
                value: 500,
                message: 'Description must not exceed 500 characters',
            },
        },
        discountType: {
            required: 'Discount type is required',
        },
        discountValue: {
            required: 'Discount value is required',
            min: {
                value: 0.01,
                message: 'Discount value must be greater than 0',
            },
            validate: (value: number) => {
                // Check if discount type is percentage and value is more than 100
                if (watchedValues.discountType === 'percentage' && value > 100) {
                    return 'Discount percentage cannot exceed 100%';
                }
                return true;
            }
        },
        maxRedemptionCount: {
            min: {
                value: 0,
                message: 'Maximum redemption count cannot be negative',
            },
        },
        validFrom: {
            required: 'Valid from date is required',
            validate: (value: string) => {
                const today = new Date().toISOString().split('T')[0]
                return value >= today || 'Valid from date cannot be in the past'
            },
        },
        validUntil: {
            required: 'Valid until date is required',
            validate: (value: string) => {
                const today = new Date().toISOString().split('T')[0]
                return value >= today || 'Valid until date cannot be in the past'
            },
            // validate: (value: string) => {
            //     return value > watchedValues.validFrom || 'Valid until date must be after valid from date'
            // },
        },
        minOrderAmount: {
            min: {
                value: 0,
                message: 'Minimum order amount cannot be negative',
            },
        },
        maxDiscountAmount: {
            min: {
                value: 0,
                message: 'Maximum discount amount cannot be negative',
            },
        },
    };

    if (isLoading) {
        return (
            <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '400px' }}>
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </div>
        );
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
                                <div className="dashHeader p-xl-5 p-4 pb-xl-0 pb-0 py-lg-0 py-5">
                                    <h2 className="fw-medium mb-0">
                                        {isEditMode ? 'Edit Coupon' : 'Add Coupon'} - {businessName ? businessName : businessNameParam}
                                    </h2>
                                </div>

                                <div className="dashCaption p-xl-5 p-3 p-md-4">
                                    <form onSubmit={handleSubmit(onSubmit)}>
                                        <div className="row align-items-start g-4 mb-lg-5 mb-4">
                                            <div className="col-xl-12 col-lg-12 col-md-12">
                                                <div className="card rounded-3 shadow-sm">
                                                    <div className="card-header py-4 px-4">
                                                        <h4 className="fs-5 fw-medium">
                                                            <i className="bi bi-percent text-primary me-2"></i>
                                                            {isEditMode ? 'Edit Coupon' : 'Add New Coupon'}
                                                        </h4>
                                                    </div>
                                                    <div className="card-body">
                                                        <div className="row">
                                                            {/* Title Field */}
                                                            <div className="col-xl-6 col-lg-6 col-md-6 col-sm-12">
                                                                <div className="form-group form-border">
                                                                    <label className="lableTitle">
                                                                        Coupon Title <span className="text-danger">*</span>
                                                                    </label>
                                                                    <input
                                                                        type="text"
                                                                        className={`form-control rounded ${errors.title ? 'is-invalid' : ''}`}
                                                                        placeholder="e.g. Summer Sale 2024"
                                                                        {...register('title', validationRules.title)}
                                                                    />
                                                                    {errors.title && (
                                                                        <div className="invalid-feedback">{errors.title.message}</div>
                                                                    )}
                                                                </div>
                                                            </div>

                                                            {/* Coupon Image Field */}
                                                            <div className="col-xl-6 col-lg-6 col-md-6 col-sm-12">
                                                                <ImageUploadField
                                                                    id="couponImage"
                                                                    label="Coupon Image"
                                                                    value={watchedValues.couponImage || ''}
                                                                    onChange={handleCouponImageChange}
                                                                    disabled={isEditMode}
                                                                />
                                                                {isEditMode && (
                                                                    <small className="text-muted d-block mt-1">
                                                                        Image cannot be changed in edit mode
                                                                    </small>
                                                                )}
                                                            </div>

                                                            {/* Discount Type Field */}
                                                            <div className="col-xl-6 col-lg-6 col-md-6 col-sm-12">
                                                                <div className="form-group form-border">
                                                                    <label className="lableTitle">
                                                                        Discount Type <span className="text-danger">*</span>
                                                                    </label>
                                                                    <select
                                                                        className={`form-control rounded ${errors.discountType ? 'is-invalid' : ''}`}
                                                                        {...register('discountType', validationRules.discountType)}
                                                                    >
                                                                        <option value="percentage">Percentage</option>
                                                                        <option value="fixed">Fixed Amount</option>
                                                                    </select>
                                                                    {errors.discountType && (
                                                                        <div className="invalid-feedback">{errors.discountType.message}</div>
                                                                    )}
                                                                </div>
                                                            </div>

                                                            {/* Discount Value Field */}
                                                            <div className="col-xl-6 col-lg-6 col-md-6 col-sm-12">
                                                                <div className="form-group form-border">
                                                                    <label className="lableTitle">
                                                                        {watchedValues.discountType === 'percentage'
                                                                            ? 'Discount Percentage'
                                                                            : 'Discount Amount'} <span className="text-danger">*</span>
                                                                    </label>
                                                                    <input
                                                                        type="number"
                                                                        step="0.01"
                                                                        className={`form-control rounded ${errors.discountValue ? 'is-invalid' : ''}`}
                                                                        placeholder={watchedValues.discountType === 'percentage' ? "e.g. 20" : "e.g. 5"}
                                                                        {...register('discountValue', {
                                                                            ...validationRules.discountValue,
                                                                            valueAsNumber: true
                                                                        })}
                                                                    />
                                                                    {errors.discountValue && (
                                                                        <div className="invalid-feedback">{errors.discountValue.message}</div>
                                                                    )}
                                                                </div>
                                                            </div>

                                                            {/* Minimum Order Amount Field */}
                                                            <div className="col-xl-6 col-lg-6 col-md-6 col-sm-12">
                                                                <div className="form-group form-border">
                                                                    <label className="lableTitle">Minimum Order Amount</label>
                                                                    <input
                                                                        type="number"
                                                                        step="0.01"
                                                                        className={`form-control rounded ${errors.minOrderAmount ? 'is-invalid' : ''}`}
                                                                        placeholder="No minimum"
                                                                        {...register('minOrderAmount', {
                                                                            ...validationRules.minOrderAmount,
                                                                            valueAsNumber: true
                                                                        })}
                                                                    />
                                                                    {errors.minOrderAmount && (
                                                                        <div className="invalid-feedback">{errors.minOrderAmount.message}</div>
                                                                    )}
                                                                </div>
                                                            </div>

                                                            {/* Valid From Field */}
                                                            <div className="col-xl-6 col-lg-6 col-md-6 col-sm-12">
                                                                <div className="form-group form-border">
                                                                    <label className="lableTitle">
                                                                        Valid From <span className="text-danger">*</span>
                                                                    </label>
                                                                    <input
                                                                        type="date"
                                                                        className={`form-control rounded ${errors.validFrom ? 'is-invalid' : ''}`}
                                                                        {...register('validFrom', validationRules.validFrom)}
                                                                        min={new Date().toISOString().split('T')[0]}
                                                                    />
                                                                    {errors.validFrom && (
                                                                        <div className="invalid-feedback">{errors.validFrom.message}</div>
                                                                    )}
                                                                </div>
                                                            </div>

                                                            {/* Valid Until Field */}
                                                            <div className="col-xl-6 col-lg-6 col-md-6 col-sm-12">
                                                                <div className="form-group form-border">
                                                                    <label className="lableTitle">
                                                                        Valid Until <span className="text-danger">*</span>
                                                                    </label>
                                                                    <input
                                                                        type="date"
                                                                        className={`form-control rounded ${errors.validUntil ? 'is-invalid' : ''}`}
                                                                        {...register('validUntil', validationRules.validUntil)}
                                                                        min={new Date().toISOString().split('T')[0]}
                                                                    />
                                                                    {errors.validUntil && (
                                                                        <div className="invalid-feedback">{errors.validUntil.message}</div>
                                                                    )}
                                                                </div>
                                                            </div>

                                                            {/* Maximum Discount Amount (only for percentage) */}
                                                            {watchedValues.discountType === 'percentage' && (
                                                                <div className="col-xl-6 col-lg-6 col-md-6 col-sm-12">
                                                                    <div className="form-group form-border">
                                                                        <label className="lableTitle">Maximum Discount Amount</label>
                                                                        <input
                                                                            type="number"
                                                                            step="0.01"
                                                                            className={`form-control rounded ${errors.maxDiscountAmount ? 'is-invalid' : ''}`}
                                                                            placeholder="No maximum"
                                                                            {...register('maxDiscountAmount', {
                                                                                ...validationRules.maxDiscountAmount,
                                                                                valueAsNumber: true
                                                                            })}
                                                                        />
                                                                        {errors.maxDiscountAmount && (
                                                                            <div className="invalid-feedback">{errors.maxDiscountAmount.message}</div>
                                                                        )}
                                                                    </div>
                                                                </div>
                                                            )}

                                                            {/* Maximum Redemption Count */}
                                                            <div className="col-xl-6 col-lg-6 col-md-6 col-sm-12">
                                                                <div className="form-group form-border">
                                                                    <label className="lableTitle">Maximum Redemption Count</label>
                                                                    <input
                                                                        type="number"
                                                                        className={`form-control rounded ${errors.maxRedemptionCount ? 'is-invalid' : ''}`}
                                                                        placeholder="0 for unlimited"
                                                                        min="0"
                                                                        {...register('maxRedemptionCount', {
                                                                            ...validationRules.maxRedemptionCount,
                                                                            valueAsNumber: true
                                                                        })}
                                                                    />
                                                                    {errors.maxRedemptionCount && (
                                                                        <div className="invalid-feedback">{errors.maxRedemptionCount.message}</div>
                                                                    )}
                                                                </div>
                                                            </div>

                                                            {/* Coupon Visibility Field - Using 0/1 values */}
                                                            <div className="col-xl-6 col-lg-6 col-md-6 col-sm-12">
                                                                <div className="form-group form-border">
                                                                    <label className="lableTitle">
                                                                        Coupon Visibility <span className="text-danger">*</span>
                                                                    </label>
                                                                    <select
                                                                        className={`form-control rounded ${errors.isPrivate ? 'is-invalid' : ''}`}
                                                                        {...register('isPrivate', {
                                                                            required: 'Coupon visibility is required',
                                                                            valueAsNumber: true
                                                                        })}
                                                                    >
                                                                        <option value="0">Public</option>
                                                                        <option value="1">Private</option>
                                                                    </select>
                                                                    {errors.isPrivate && (
                                                                        <div className="invalid-feedback">{errors.isPrivate.message}</div>
                                                                    )}
                                                                    <small className="text-muted d-block mt-1">
                                                                        Private coupons are only visible to specific users
                                                                    </small>
                                                                </div>
                                                            </div>

                                                            {/* User Selection (only visible when isPrivate is true) */}
                                                            {/* {watchedValues.isPrivate === 1 && (
                                                                <div className="col-xl-6 col-lg-6 col-md-6 col-sm-12">
                                                                    <div className="form-group form-border">
                                                                        <label className="lableTitle">
                                                                            Select Users for Private Coupon <span className="text-danger">*</span>
                                                                        </label>
                                                                        <UserDropdown
                                                                            users={users}
                                                                            selectedUserIds={watchedValues.userId || []}
                                                                            onUserChange={handleUserChange}
                                                                        />
                                                                        <small className="text-muted d-block mt-1">
                                                                            Select users who can access this private coupon
                                                                        </small>
                                                                    </div>
                                                                </div>
                                                            )} */}

                                                            {/* Description Field */}
                                                            <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12">
                                                                <div className="form-group form-border">
                                                                    <label className="lableTitle">
                                                                        Description <span className="text-danger">*</span>
                                                                    </label>
                                                                    <textarea
                                                                        className={`form-control rounded ${errors.description ? 'is-invalid' : ''}`}
                                                                        placeholder="Describe the coupon offer..."
                                                                        rows={3}
                                                                        {...register('description', validationRules.description)}
                                                                    />
                                                                    {errors.description && (
                                                                        <div className="invalid-feedback">{errors.description.message}</div>
                                                                    )}
                                                                </div>
                                                            </div>
                                                            {/* Submit Buttons */}
                                                            <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12">
                                                                <div className="d-flex align-items-center justify-content-between gap-3">
                                                                    <button
                                                                        type="button"
                                                                        onClick={() => router.push(isEditMode ? '/coupon-list' : '/bussiness-list')}
                                                                        className="btn btn-outline-secondary rounded-pill fw-medium"
                                                                        disabled={submitting}
                                                                    >
                                                                        <BsArrowLeftCircle className="me-2" />
                                                                        Back to {isEditMode ? 'Coupon List' : 'Business List'}
                                                                    </button>

                                                                    <button
                                                                        type="submit"
                                                                        className="btn btn-primary rounded-pill fw-medium"
                                                                        disabled={submitting}
                                                                    >
                                                                        {submitting ? (
                                                                            <>
                                                                                <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                                                                                {isEditMode ? 'Updating Coupon...' : 'Submitting Coupon...'}
                                                                            </>
                                                                        ) : (
                                                                            <>
                                                                                {isEditMode ? 'Update Coupon' : 'Submit Coupon'}
                                                                                <BsArrowRightCircle className="ms-2" />
                                                                            </>
                                                                        )}
                                                                    </button>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </form>

                                    <div className="row align-items-start g-4">
                                        <div className="col-xl-12 col-lg-12 col-md-12">
                                            <p className="text-muted m-0">
                                                © {new Date().getFullYear()} BuzzUpp. Develop with{' '}
                                                <FaHeart className="ms-1 text-danger" /> By{' '}
                                                <Link href="https://www.solzit.com/" target="_blank">
                                                    Soluzione Services
                                                </Link>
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