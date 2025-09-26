'use client'
import React, { useState, ChangeEvent, useEffect } from 'react'
import Link from 'next/link'
import { useForm } from 'react-hook-form'
import Select from 'react-select';
import AdminNavbar from '../components/navbar/admin-navbar'
import AdminSidebar from '../components/admin/admin-sidebar'
import adminServices, { getBusinessMenuCategoryList } from '../services/admin-services';
import { FaHeart } from 'react-icons/fa6'
import { BsArrowLeftCircle, BsArrowRightCircle, BsPlusCircle, BsX } from 'react-icons/bs'
import BackToTop from '../components/back-to-top'
import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import SweetAlertService from '../services/SweetAlertService';

export interface MenuType {
    value: string;
    label: string;
}

type FormData = {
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
    statusId?: string;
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

    const [menuCategoryOptions, setMenuCategoryOptions] = useState<MenuType[]>([]);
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
            code: '',
            discountType: 'percentage',
            discountValue: 0,
            validFrom: new Date().toISOString().split('T')[0],
            validUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            minOrderAmount: 0,
            maxDiscountAmount: 0,
            applicableCategories: [],
            applicableItems: [],
            couponImage: '',
        }
    });

    const watchedValues = watch();

    const handleCouponImageChange = (image: string) => {
        setValue('couponImage', image);
    };

    const handleCouponCategoryChange = (selectedValues: string[]) => {
        setValue('applicableCategories', selectedValues);
    };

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

                // Fetch menu categories and business details in parallel
                const [menuCategories, businessDetails] = await Promise.all([
                    getBusinessMenuCategoryList(),
                    adminServices.getBusinessDetailsById(targetBusinessId)
                ]);

                // Set menu category options
                setMenuCategoryOptions(menuCategories.map((m: any) => ({
                    value: m.id,
                    label: m.name
                })));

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
                        reset({
                            code: couponDetails.code || '',
                            discountType: couponDetails.discountType || 'percentage',
                            discountValue: couponDetails.discountValue || 0,
                            couponImage: couponDetails.couponImage || '',
                            maxDiscountAmount: couponDetails.maxDiscountAmount || 0,
                            minOrderAmount: couponDetails.minOrderAmount || 0,
                            validFrom: couponDetails.validFrom ? new Date(couponDetails.validFrom).toISOString().split('T')[0] : new Date().toISOString().split('T')[0],
                            validUntil: couponDetails.validUntil ? new Date(couponDetails.validUntil).toISOString().split('T')[0] : new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
                            applicableCategories: couponDetails.applicableCategories || [],
                            applicableItems: couponDetails.applicableItems || [],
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
    }, [id, couponId, businessId, businessNameParam, router, reset]);

    const onSubmit = async (data: FormData) => {
        try {
            const targetBusinessId = isEditMode ? businessId : id;

            if (!targetBusinessId) {
                SweetAlertService.error('Business ID is required');
                return;
            }

            setSubmitting(true);

            if (isEditMode && couponId) {
                // Update existing coupon
                const payload = {
                    id: couponId,
                    code: data.code.trim(),
                    discountType: data.discountType,
                    discountValue: data.discountValue,
                    couponImage: data.couponImage || '',
                    maxDiscountAmount: data.maxDiscountAmount,
                    minOrderAmount: data.minOrderAmount,
                    validFrom: data.validFrom,
                    validUntil: data.validUntil,
                    applicableCategories: data.applicableCategories || [],
                    applicableItems: data.applicableItems || [],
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
                const payload = [{
                    businessId: targetBusinessId,
                    code: data.code.trim(),
                    discountType: data.discountType,
                    discountValue: data.discountValue,
                    couponImage: data.couponImage || '',
                    maxDiscountAmount: data.maxDiscountAmount,
                    minOrderAmount: data.minOrderAmount,
                    validFrom: data.validFrom,
                    validUntil: data.validUntil,
                    applicableCategories: data.applicableCategories || [],
                    applicableItems: data.applicableItems || [],
                    statusId: '68d50db3822cbda3c5786d74',

                }];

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

    // Validation rules
    const validationRules = {
        code: {
            required: 'Coupon code is required',
            minLength: {
                value: 3,
                message: 'Coupon code must be at least 3 characters long',
            },
            maxLength: {
                value: 20,
                message: 'Coupon code must not exceed 20 characters',
            },
            pattern: {
                value: /^[A-Z0-9]+$/,
                message: 'Coupon code must contain only uppercase letters and numbers',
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
                return value > watchedValues.validFrom || 'Valid until date must be after valid from date'
            },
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
    }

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
                                                            <div className="col-xl-6 col-lg-6 col-md-6 col-sm-12">
                                                                <div className="form-group form-border">
                                                                    <label className="lableTitle">
                                                                        Coupon Code <span className="text-danger">*</span>
                                                                    </label>
                                                                    <input
                                                                        type="text"
                                                                        className={`form-control rounded ${errors.code ? 'is-invalid' : ''} ${isEditMode ? 'bg-light' : ''}`}
                                                                        placeholder="e.g. SUMMER20"
                                                                        {...register('code', validationRules.code)}
                                                                        readOnly={isEditMode}
                                                                        style={isEditMode ? { cursor: 'not-allowed' } : {}}
                                                                    />
                                                                    {isEditMode && (
                                                                        <small className="text-muted d-block mt-1">
                                                                            Coupon code cannot be changed in edit mode
                                                                        </small>
                                                                    )}
                                                                    {errors.code && (
                                                                        <div className="invalid-feedback">{errors.code.message}</div>
                                                                    )}
                                                                </div>
                                                            </div>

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

                                                            <div className="col-xl-6 col-lg-6 col-md-6 col-sm-12">
                                                                <div className="form-group form-border">
                                                                    <label className="lableTitle">
                                                                        Valid Until <span className="text-danger">*</span>
                                                                    </label>
                                                                    <input
                                                                        type="date"
                                                                        className={`form-control rounded ${errors.validUntil ? 'is-invalid' : ''}`}
                                                                        {...register('validUntil', validationRules.validUntil)}
                                                                        min={watchedValues.validFrom}
                                                                    />
                                                                    {errors.validUntil && (
                                                                        <div className="invalid-feedback">{errors.validUntil.message}</div>
                                                                    )}
                                                                </div>
                                                            </div>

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
                                                                            watchedValues.applicableCategories?.includes(option.value)
                                                                        )}
                                                                        onChange={(selectedOptions) => {
                                                                            const selectedValues = (selectedOptions as MenuType[]).map(option => option.value);
                                                                            handleCouponCategoryChange(selectedValues);
                                                                        }}
                                                                    />
                                                                </div>
                                                            </div>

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