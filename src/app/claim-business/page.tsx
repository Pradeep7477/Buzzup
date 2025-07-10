'use client'
import React, { useState } from 'react'
import dynamic from 'next/dynamic'
import { useForm } from 'react-hook-form'
import { FaFile } from 'react-icons/fa'
import { BsPatchQuestionFill } from 'react-icons/bs'
import { BsGeoAlt } from 'react-icons/bs'
import NavbarLight from '../components/navbar/navbar-light'
import Footer from '../components/footer/footer'
import AdminNavbar from '../components/navbar/admin-navbar'
import AdminSidebar from '../components/admin/admin-sidebar'

const Select = dynamic(() => import('react-select'), { ssr: false })

type FormData = {
    businessName: string
    email: string
    phone: string
    category: string
    message: string
    address: string
    city: string
    state: string
    postalCode: string
    zipCode: string
}

type SelectOption = {
    value: string
    label: string
}

const categoryOptions: SelectOption[] = [
    { value: '1', label: 'Pub' },
    { value: '2', label: 'Night Club' },
    { value: '3', label: 'Liquor Store' },
    { value: '4', label: 'Bar & Lounge' },
    { value: '5', label: 'Wine Shop' },
    { value: '6', label: 'Craft Beer Brewery' },
    { value: '7', label: 'Cocktail Bar' },
    { value: '8', label: 'Other Alcohol Services' },
]

const cityOptions: SelectOption[] = [
    { value: 'bhopal', label: 'Bhopal' },
    { value: 'indore', label: 'Indore' },
    { value: 'delhi', label: 'Delhi' },
    { value: 'mumbai', label: 'Mumbai' },
]

export default function ClaimBusiness() {
    const [successMessage, setSuccessMessage] = useState('')
    const [errorMessage, setErrorMessage] = useState('')

    const {
        register,
        handleSubmit,
        formState: { errors },
        setValue,
        watch,
    } = useForm<FormData>()

    const onSubmit = (data: FormData) => {
        console.log('Submitted Data:', data)
        setSuccessMessage('Business claim submitted successfully!')
        setErrorMessage('')
    }

    const renderError = (error: any) =>
        error && <small className="text-danger">{error.message}</small>

    return (
        <>
            <AdminNavbar />
            {/* <NavbarLight /> */}
            <div className="container-fluid p-0">
                <div className="row user-dashboard g-0">
                    {/* <AdminSidebar /> */}
                    <div className="col-xl-10 col-lg-9 col-md-12 pt-lg-0 pt-5">
                        <div className="user-dashboard-box bg-light">
                            <div className="dashHeader p-xl-5 p-4 pb-xl-0 pb-0 py-lg-0 py-5">
                                <h2 className="fw-medium mb-0">Claim Business</h2>
                            </div>

                            <div className="dashCaption p-xl-5 p-3 p-md-4">
                                {successMessage && <div className="alert alert-success mb-4">{successMessage}</div>}
                                {errorMessage && <div className="alert alert-danger mb-4">{errorMessage}</div>}

                                <form onSubmit={handleSubmit(onSubmit)}>
                                    <div className="row align-items-start g-4 mb-lg-5 mb-4">
                                        <div className="col-xl-12 col-lg-12 col-md-12">
                                            <div className="card rounded-3 shadow-sm">
                                                <div className="card-header py-4 px-4">
                                                    <h4 className="fs-5 fw-medium">
                                                        <FaFile className="text-primary me-2" /> Business Information
                                                    </h4>
                                                </div>

                                                <div className="card-body">
                                                    <div className="row">
                                                        <div className="col-12">
                                                            <div className="form-group form-border">
                                                                <label className="lableTitle">
                                                                    Business Name
                                                                    <BsPatchQuestionFill className="lableTip" data-bs-toggle="tooltip" data-bs-title="Name of your business" />
                                                                </label>
                                                                <input
                                                                    type="text"
                                                                    className={`form-control rounded ${errors.businessName ? 'is-invalid' : ''}`}
                                                                    placeholder="Eg. Pizza Palace"
                                                                    {...register('businessName', { required: 'Business name is required' })}
                                                                />
                                                                {renderError(errors.businessName)}
                                                            </div>
                                                        </div>

                                                        <div className="col-md-6">
                                                            <div className="form-group form-border">
                                                                <label className="lableTitle">Email</label>
                                                                <input
                                                                    type="email"
                                                                    className={`form-control rounded ${errors.email ? 'is-invalid' : ''}`}
                                                                    placeholder="example@email.com"
                                                                    {...register('email', { required: 'Email is required' })}
                                                                />
                                                                {renderError(errors.email)}
                                                            </div>
                                                        </div>

                                                        <div className="col-md-6">
                                                            <div className="form-group form-border">
                                                                <label className="lableTitle">Phone</label>
                                                                <input
                                                                    type="tel"
                                                                    className={`form-control rounded ${errors.phone ? 'is-invalid' : ''}`}
                                                                    placeholder="Enter phone number"
                                                                    {...register('phone', { required: 'Phone number is required' })}
                                                                />
                                                                {renderError(errors.phone)}
                                                            </div>
                                                        </div>

                                                        <div className="col-md-6">
                                                            <div className="form-group form-border">
                                                                <label className="lableTitle">Category</label>
                                                                <Select
                                                                    placeholder="Choose a category"
                                                                    options={categoryOptions}
                                                                    className={`form-control p-0 ${errors.category ? 'is-invalid' : ''}`}
                                                                    onChange={(selected: any) => {
                                                                        if (selected) {
                                                                            setValue('category', selected.value, { shouldValidate: true })
                                                                        }
                                                                    }}
                                                                    value={categoryOptions.find(option => option.value === watch('category'))}
                                                                />
                                                                {renderError(errors.category)}
                                                            </div>
                                                        </div>

                                                        {/* Location Fields */}
                                                        <div className="col-12">
                                                            <div className="form-group form-border">
                                                                <label className="lableTitle">
                                                                    <BsGeoAlt className="text-primary me-2" />
                                                                    Address
                                                                </label>
                                                                <input
                                                                    type="text"
                                                                    className={`form-control rounded ${errors.address ? 'is-invalid' : ''}`}
                                                                    placeholder="202 Near house market"
                                                                    {...register('address', { required: 'Address is required' })}
                                                                />
                                                                {renderError(errors.address)}
                                                            </div>
                                                        </div>

                                                        <div className="col-md-6">
                                                            <div className="form-group form-border">
                                                                <label className="lableTitle">City</label>
                                                                <Select
                                                                    options={cityOptions}
                                                                    placeholder="City, Country or zip"
                                                                    className={`form-control ${errors.city ? 'is-invalid' : ''}`}
                                                                    onChange={(selected: any) => {
                                                                        if (selected) {
                                                                            setValue('city', selected.value, { shouldValidate: true })
                                                                        }
                                                                    }}
                                                                />
                                                                {renderError(errors.city)}
                                                            </div>
                                                        </div>

                                                        <div className="col-md-6">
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

                                                        <div className="col-md-6">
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
                                                                            message: 'Postal code should contain only numbers',
                                                                        },
                                                                    })}
                                                                />
                                                                {renderError(errors.postalCode)}
                                                            </div>
                                                        </div>

                                                        <div className="col-md-6">
                                                            <div className="form-group form-border">
                                                                <label className="lableTitle">Zip Code</label>
                                                                <input
                                                                    type="text"
                                                                    className={`form-control rounded ${errors.zipCode ? 'is-invalid' : ''}`}
                                                                    placeholder="Zip Code"
                                                                    {...register('zipCode', {
                                                                        required: 'Zip code is required',
                                                                        pattern: {
                                                                            value: /^[0-9]+$/,
                                                                            message: 'Zip code should contain only numbers',
                                                                        },
                                                                    })}
                                                                />
                                                                {renderError(errors.zipCode)}
                                                            </div>
                                                        </div>

                                                        {/* Message */}
                                                        <div className="col-12">
                                                            <div className="form-group form-border">
                                                                <label className="lableTitle">Message / About</label>
                                                                <textarea
                                                                    className={`form-control rounded ht-150 ${errors.message ? 'is-invalid' : ''}`}
                                                                    placeholder="Tell us about your business..."
                                                                    {...register('message', {
                                                                        required: 'Message is required',
                                                                        minLength: {
                                                                            value: 50,
                                                                            message: 'Minimum 50 characters required',
                                                                        },
                                                                    })}
                                                                ></textarea>
                                                                {renderError(errors.message)}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="mt-4">
                                                <button type="submit" className="btn btn-primary px-4 py-2">
                                                    Submit Claim
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </>
    )
}
