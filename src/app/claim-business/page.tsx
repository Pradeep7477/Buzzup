'use client'
import React, { useEffect, useState } from 'react'
import dynamic from 'next/dynamic'
import { useForm, Controller } from "react-hook-form";
import { FaFile } from 'react-icons/fa'
import { BsPatchQuestionFill } from 'react-icons/bs'
import { BsGeoAlt } from 'react-icons/bs'
import Footer from '../components/footer/footer'
import AdminNavbar from '../components/navbar/admin-navbar'
import { GetBusinessMetaList, getBusinessById, CreateBusinessClaim } from '../services/business-services'
import SweetAlertService from '../services/SweetAlertService';
import NavbarLight from '../components/navbar/navbar-light';
import NavbarDark from '../components/navbar/navbar-dark';


const Select = dynamic(() => import('react-select'), { ssr: false })



// type ClaimFormData = {
//     businessName: string
//     email: string
//     phone: string
//     category: string
//     message: string
//     firstName: string;
//     lastName: string;
//     contactNumber: string;
//     businessId: string;
//     comment: string;
//     address: string;
//     city: string;
//     state: string;
//     postalCode: string;
//     zipCode: string;
//     claimBusinessStatusId: '68cd2291354aae3709bdf490';  // 👈 added
// };
type ClaimFormData = {
    firstName: string;
    lastName: string;
    email: string;
    contactNumber: string;
    businessId: string;
    comment: string;
    address: string;
    city: string;
    state: string;
    postalCode: string;
    zipCode: string;
    claimBusinessStatusId: string;
};


type SelectOption = {
    value: string
    label: string
}

export default function ClaimBusiness() {
    const [successMessage, setSuccessMessage] = useState('')
    const [errorMessage, setErrorMessage] = useState('')
    const [businessList, setBusinessList] = useState<SelectOption[]>([])




    const {
        register,
        handleSubmit,
        formState: { errors },
        setValue,
        watch,
        control,
        reset,
        setError,
        clearErrors,
    } = useForm<ClaimFormData>({
        defaultValues: {
            firstName: "",
            lastName: "",
            email: "",
            contactNumber: "",
            businessId: "",   // ✅ matches API
            comment: "",
            address: "",
            city: "",
            state: "",
            postalCode: "",
            zipCode: "",
        },
    });


    // fetch API
    const fetchBusinessMetaList = async () => {
        try {
            const response = await GetBusinessMetaList();

            if (!response || !response.data || !Array.isArray(response.data)) {
                // console.error(" Invalid business list response:", response);
                setBusinessList([]); // prevent further errors
                return;
            }

            const options = response.data.map((item: any) => ({
                value: item.id,
                label: item.name,
            }));

            setBusinessList(options);
        } catch (error) {
            // console.error("Error fetching business list", error);
        }
    };


    const handleBusinessChange = async (selected: any) => {
        debugger
        if (selected) {
            // set the selected businessId in form
            setValue("businessId", selected.value, { shouldValidate: true });
            setValue("claimBusinessStatusId", '68cd2291354aae3709bdf490');

            try {
                const response = await getBusinessById(selected.value); // 👈 call API with ID
                const businessData = response;

                // ✅ patch fields (make sure API keys match your form fields)
                // setValue("email", businessData?.email || "");
                // setValue("phone", businessData?.mobileNumber || "");
                setValue("address", businessData?.businessAddress?.address || "");
                setValue("city", businessData?.businessAddress?.city || "");
                setValue("state", businessData?.businessAddress?.stateId || "");
                setValue("postalCode", businessData?.businessAddress?.zipcode || "");
                setValue("zipCode", businessData?.businessAddress?.zipcode || "");
                setValue("claimBusinessStatusId", "68cd2291354aae3709bdf490");

            } catch (error) {
                console.error("Error fetching business details", error);
            }
        }
    };




    useEffect(() => {
        fetchBusinessMetaList()
    }, [])

    const onSubmit = async (data: ClaimFormData) => {

        try {

            const response = await CreateBusinessClaim(data);
            console.log("✅ API success:", response);

            if (response?.isSuccessful) {

                SweetAlertService.success({
                    message: response?.messageDetail?.message || "Your claim was submitted successfully.",
                });
                reset();
            } else {

                SweetAlertService.failed({
                    message: response?.messageDetail?.message || "Something went wrong. Please try again.",
                    data: response,
                });
            }
        } catch (error: any) {


            SweetAlertService.failed({
                message: 'Failed to submit business claim.',
                data: { message: error?.response?.data?.message || '' }
            });
        }
    };


    const renderError = (error: any) =>
        error && <small className="text-danger">{error.message}</small>

    // watch selected businessName so <Select /> shows correct value
    const selectedBusiness = businessList.find(
        (b) => b.value === watch('businessId')
    )

    return (
        <>
            {/* <AdminNavbar /> */}
            <NavbarDark />
            <div className="container-fluid p-0">
                <div className="row user-dashboard g-0">
                    {/* <AdminSidebar /> */}
                    <div className="col-xl-12 col-lg-12 col-md-12 pt-lg-0 pt-5">
                        <div className="user-dashboard-box bg-light">
                            <div className="dashHeader p-xl-5 p-4 pb-xl-0 pb-0 py-lg-0 py-5">
                                <h3 className="fw-medium mb-0">Claim Business</h3>
                            </div>

                            <div className="dashCaption p-xl-2 p-2 p-md-2">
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
                                                        {/* Business Name */}
                                                        <div className="col-md-12">
                                                            <div className="form-group form-border">
                                                                <label className="lableTitle">
                                                                    Business Name <span className="text-danger">*</span>
                                                                </label>
                                                                <Controller
                                                                    name="businessId"
                                                                    control={control}
                                                                    rules={{ required: "Business name is required" }}
                                                                    render={({ field }) => (
                                                                        <Select
                                                                            {...field}
                                                                            options={businessList}
                                                                            placeholder="Select Business"
                                                                            value={businessList.find((b) => b.value === field.value) || null}
                                                                            className={`form-control ${errors.businessId ? "is-invalid" : ""}`}
                                                                            onChange={(selected: any) => {
                                                                                field.onChange(selected?.value || "");
                                                                                handleBusinessChange(selected);
                                                                            }}
                                                                        />
                                                                    )}
                                                                />
                                                                {errors.businessId && (
                                                                    <span className="text-danger">{errors.businessId.message}</span>
                                                                )}
                                                            </div>
                                                        </div>

                                                        {/* Email */}
                                                        <div className="col-md-6">
                                                            <div className="form-group form-border">
                                                                <label className="lableTitle">
                                                                    Email <span className="text-danger">*</span>
                                                                </label>
                                                                <input
                                                                    type="email"
                                                                    className={`form-control rounded ${errors.email ? "is-invalid" : ""}`}
                                                                    placeholder="example@email.com"
                                                                    {...register("email", {
                                                                        required: "Email is required",
                                                                        pattern: {
                                                                            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, // standard email regex
                                                                            message: "Please enter a valid email address",
                                                                        },
                                                                        onChange: (e) => {
                                                                            // live runtime validation
                                                                            const value = e.target.value;
                                                                            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) && value.length > 0) {
                                                                                setError("email", { type: "manual", message: "Invalid email format" });
                                                                            } else {
                                                                                clearErrors("email");
                                                                            }
                                                                        },
                                                                    })}
                                                                />
                                                                {renderError(errors.email)}
                                                            </div>
                                                        </div>


                                                        {/* Phone */}
                                                        {/* Phone */}
                                                        <div className="col-md-6">
                                                            <div className="form-group form-border">
                                                                <label className="lableTitle">
                                                                    Phone <span className="text-danger">*</span>
                                                                </label>
                                                                <input
                                                                    type="tel"
                                                                    className={`form-control rounded ${errors.contactNumber ? "is-invalid" : ""}`}
                                                                    placeholder="Enter phone number"
                                                                    maxLength={10}
                                                                    {...register("contactNumber", {
                                                                        required: "Phone number is required",
                                                                        pattern: {
                                                                            value: /^[0-9]{10}$/,
                                                                            message: "Phone number must be 10 digits",
                                                                        },
                                                                    })}
                                                                    onKeyDown={(e) => {
                                                                        // Allow: Backspace, Delete, Tab, Arrow keys
                                                                        if (
                                                                            ["Backspace", "Delete", "Tab", "ArrowLeft", "ArrowRight"].includes(e.key)
                                                                        ) return;

                                                                        // Block non-numeric keys
                                                                        if (!/^[0-9]$/.test(e.key)) e.preventDefault();
                                                                    }}
                                                                />
                                                                {renderError(errors.contactNumber)}
                                                            </div>
                                                        </div>


                                                        {/* Address */}
                                                        <div className="col-12">
                                                            <div className="form-group form-border">
                                                                <label className="lableTitle">
                                                                    <BsGeoAlt className="text-primary me-2" />
                                                                    Address <span className="text-danger">*</span>
                                                                </label>
                                                                <input
                                                                    type="text"
                                                                    className={`form-control rounded ${errors.address ? "is-invalid" : ""}`}
                                                                    placeholder="202 Near house market"
                                                                    {...register("address", { required: "Address is required" })}
                                                                />
                                                                {renderError(errors.address)}
                                                            </div>
                                                        </div>

                                                        {/* City */}
                                                        <div className="col-md-6">
                                                            <div className="form-group form-border">
                                                                <label className="lableTitle">
                                                                    City <span className="text-danger">*</span>
                                                                </label>
                                                                <input
                                                                    type="text"
                                                                    placeholder="City"
                                                                    className={`form-control rounded ${errors.city ? "is-invalid" : ""}`}
                                                                    {...register("city", { required: "City is required" })}
                                                                />
                                                                {renderError(errors.city)}
                                                            </div>
                                                        </div>

                                                        {/* State */}
                                                        <div className="col-md-6">
                                                            <div className="form-group form-border">
                                                                <label className="lableTitle">
                                                                    State <span className="text-danger">*</span>
                                                                </label>
                                                                <input
                                                                    type="text"
                                                                    className={`form-control rounded ${errors.state ? "is-invalid" : ""}`}
                                                                    placeholder="State"
                                                                    {...register("state", { required: "State is required" })}
                                                                />
                                                                {renderError(errors.state)}
                                                            </div>
                                                        </div>

                                                        {/* Postal Code */}
                                                        <div className="col-md-6">
                                                            <div className="form-group form-border">
                                                                <label className="lableTitle">
                                                                    Postal Code <span className="text-danger">*</span>
                                                                </label>
                                                                <input
                                                                    type="text"
                                                                    className={`form-control rounded ${errors.postalCode ? "is-invalid" : ""}`}
                                                                    placeholder="Postal Code"
                                                                    {...register("postalCode", {
                                                                        required: "Postal code is required",
                                                                        pattern: { value: /^[0-9]+$/, message: "Numbers only" },
                                                                    })}
                                                                />
                                                                {renderError(errors.postalCode)}
                                                            </div>
                                                        </div>

                                                        {/* Zip Code */}
                                                        <div className="col-md-6">
                                                            <div className="form-group form-border">
                                                                <label className="lableTitle">
                                                                    Zip Code <span className="text-danger">*</span>
                                                                </label>
                                                                <input
                                                                    type="text"
                                                                    className={`form-control rounded ${errors.zipCode ? "is-invalid" : ""}`}
                                                                    placeholder="Zip Code"
                                                                    {...register("zipCode", {
                                                                        required: "Zip code is required",
                                                                        pattern: { value: /^[0-9]+$/, message: "Numbers only" },
                                                                    })}
                                                                />
                                                                {renderError(errors.zipCode)}
                                                            </div>
                                                        </div>

                                                        {/* Message */}
                                                        <div className="col-12">
                                                            <div className="form-group form-border">
                                                                <label className="lableTitle">
                                                                    Message / About <span className="text-danger">*</span>
                                                                </label>
                                                                <textarea
                                                                    className={`form-control rounded ht-150 ${errors.comment ? "is-invalid" : ""}`}
                                                                    placeholder="Tell us about your business..."
                                                                    {...register("comment", {
                                                                        required: "Message is required",
                                                                        minLength: { value: 50, message: "Minimum 50 characters required" },
                                                                    })}
                                                                ></textarea>
                                                                {renderError(errors.comment)}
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
