'use client'
import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { Suspense } from 'react'
import adminServices, { getBusinessCategoryList, getBusinessMenuCategoryList, getBusinessFeatureList } from '../services/admin-services'
import { FaFile, FaHeart } from 'react-icons/fa6'
import { BsArrowLeftCircle, BsFeather, BsGeoAlt, BsImages, BsStopwatch } from 'react-icons/bs'
import BackToTop from '../components/back-to-top'
import AdminNavbar from '../components/navbar/admin-navbar'
import AdminSidebar from '../components/admin/admin-sidebar'
import SweetAlertService from '../services/SweetAlertService'
import { MapProvider } from '@/google-maps/map-provider'
import { MapComponent } from '@/google-maps/component/map'

interface BusinessData {
    id: string
    businessId: string
    businessChange: {
        name: string
        about: string
        businessTypeId: string
        logoImageUrl: string | null
        backgroundImage: string
        firstName: string
        lastName: string
        email: string | null
        websiteURL: string
        socialMediaURL: string
        featuresId: string[]
        is24x7: boolean
        primaryContactNumber: string
        secondaryContactNumber: string | null
        galleryImage: string[]
        businessAddresses: {
            address: string
            city: string
            stateId: string
            countryId: string
            zipcode: string
            longitude: number
            latitude: number
        }
        workingHours: {
            day: string
            openingTime: string
            closingTime: string
        }[]
        menuItems: {
            categoryId: string
            itemName: string
            itemPrice: number
            menuImage: string
        }[]
        metaTitle: string
        metaDescription: string
        metaKeyword: string
    }
}

export default function BusinessViewPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <BusinessViewContent />
        </Suspense>
    )
}

function BusinessViewContent() {
    const router = useRouter()
    const searchParams = useSearchParams()
    const [businessData, setBusinessData] = useState<BusinessData | null>(null)
    const [isLoading, setIsLoading] = useState(true)
    const [featureOptions, setFeatureOptions] = useState<{ value: string; label: string }[]>([])
    const [businessTypeOptions, setBusinessTypeOptions] = useState<{ value: string; label: string }[]>([])
    const [menuCategoryOptions, setMenuCategoryOptions] = useState<{ value: string; label: string }[]>([])

    useEffect(() => {
        const fetchData = async () => {
            try {
                const id = searchParams.get("id")
                
                if (!id) {
                    SweetAlertService.error('No business ID provided')
                    router.push('/bussiness-list')
                    return
                }

                // Fetch reference data
                const [features, businessTypes, menuCategories] = await Promise.all([
                    getBusinessFeatureList(),
                    getBusinessCategoryList(),
                    getBusinessMenuCategoryList()
                ])

                setFeatureOptions(features.map((f: any) => ({
                    value: f.id,
                    label: f.name
                })))

                setBusinessTypeOptions(businessTypes.map((b: any) => ({
                    value: b.id,
                    label: b.name
                })))

                setMenuCategoryOptions(menuCategories.map((m: any) => ({
                    value: m.id,
                    label: m.name
                })))

                // Fetch business data
                const response = await adminServices.GetBusinessChangeRequestDetailsById(id)
                
                if (response?.isSuccessful && response.data) {
                    setBusinessData(response.data)
                } else {
                    SweetAlertService.error('Failed to load business details')
                    router.push('/bussiness-list')
                }
            } catch (error) {
                console.error('Error loading business data:', error)
                SweetAlertService.error('Failed to load business details')
            } finally {
                setIsLoading(false)
            }
        }

        fetchData()
    }, [searchParams, router])

    const getBusinessTypeName = (id: string) => {
        return businessTypeOptions.find(opt => opt.value === id)?.label || 'N/A'
    }

    const getFeatureNames = (ids: string[]) => {
        return ids.map(id => featureOptions.find(f => f.value === id)?.label).filter(Boolean)
    }

    const getMenuCategoryName = (id: string) => {
        return menuCategoryOptions.find(opt => opt.value === id)?.label || 'N/A'
    }

    if (isLoading) {
        return (
            <>
                <AdminNavbar />
                <section className="p-0">
                    <div className="container-fluid p-0">
                        <div className="row user-dashboard g-0">
                            <AdminSidebar />
                            <div className="col-xl-10 col-lg-9 col-md-12 pt-lg-0 pt-5">
                                <div className="user-dashboard-box bg-light">
                                    <div className="dashCaption p-xl-5 p-3 p-md-4">
                                        <div className="text-center py-5">
                                            <div className="spinner-border text-primary" role="status">
                                                <span className="visually-hidden">Loading...</span>
                                            </div>
                                            <p className="mt-3">Loading business details...</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </>
        )
    }

    if (!businessData) {
        return null
    }

    const { businessChange } = businessData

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
                                    <h2 className="fw-medium mb-0">Business Details</h2>
                                </div>

                                <div className="dashCaption p-xl-5 p-3 p-md-4">
                                    {/* Basic Information */}
                                    <div className="row align-items-start g-4 mb-lg-5 mb-4">
                                        <div className="col-xl-12 col-lg-12 col-md-12">
                                            <div className="card rounded-3 shadow-sm">
                                                <div className="card-header py-4 px-4">
                                                    <h4 className="fs-5 fw-medium">
                                                        <FaFile className="text-primary me-2" />
                                                        Basic Information
                                                    </h4>
                                                </div>
                                                <div className="card-body">
                                                    <div className="row">
                                                        <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12 mb-3">
                                                            <label className="fw-bold text-muted mb-2">Business Name</label>
                                                            <div className="form-control-plaintext border rounded p-3 bg-light">
                                                                {businessChange.name || 'N/A'}
                                                            </div>
                                                        </div>

                                                        <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12 mb-3">
                                                            <label className="fw-bold text-muted mb-2">First Name</label>
                                                            <div className="form-control-plaintext border rounded p-3 bg-light">
                                                                {businessChange.firstName || 'N/A'}
                                                            </div>
                                                        </div>

                                                        <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12 mb-3">
                                                            <label className="fw-bold text-muted mb-2">Last Name</label>
                                                            <div className="form-control-plaintext border rounded p-3 bg-light">
                                                                {businessChange.lastName || 'N/A'}
                                                            </div>
                                                        </div>

                                                        <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12 mb-3">
                                                            <label className="fw-bold text-muted mb-2">Email</label>
                                                            <div className="form-control-plaintext border rounded p-3 bg-light">
                                                                {businessChange.email || 'N/A'}
                                                            </div>
                                                        </div>

                                                        <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12 mb-3">
                                                            <label className="fw-bold text-muted mb-2">Primary Contact Number</label>
                                                            <div className="form-control-plaintext border rounded p-3 bg-light">
                                                                {businessChange.primaryContactNumber || 'N/A'}
                                                            </div>
                                                        </div>

                                                        <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12 mb-3">
                                                            <label className="fw-bold text-muted mb-2">Secondary Contact Number</label>
                                                            <div className="form-control-plaintext border rounded p-3 bg-light">
                                                                {businessChange.secondaryContactNumber || 'N/A'}
                                                            </div>
                                                        </div>

                                                        <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12 mb-3">
                                                            <label className="fw-bold text-muted mb-2">Website URL</label>
                                                            <div className="form-control-plaintext border rounded p-3 bg-light">
                                                                {businessChange.websiteURL ? (
                                                                    <a href={businessChange.websiteURL} target="_blank" rel="noopener noreferrer">
                                                                        {businessChange.websiteURL}
                                                                    </a>
                                                                ) : 'N/A'}
                                                            </div>
                                                        </div>

                                                        <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12 mb-3">
                                                            <label className="fw-bold text-muted mb-2">Social Media URL</label>
                                                            <div className="form-control-plaintext border rounded p-3 bg-light">
                                                                {businessChange.socialMediaURL ? (
                                                                    <a href={businessChange.socialMediaURL} target="_blank" rel="noopener noreferrer">
                                                                        {businessChange.socialMediaURL}
                                                                    </a>
                                                                ) : 'N/A'}
                                                            </div>
                                                        </div>

                                                        <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12 mb-3">
                                                            <label className="fw-bold text-muted mb-2">Business Category</label>
                                                            <div className="form-control-plaintext border rounded p-3 bg-light">
                                                                {getBusinessTypeName(businessChange.businessTypeId)}
                                                            </div>
                                                        </div>

                                                        <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12 mb-3">
                                                            <label className="fw-bold text-muted mb-2">Meta Title</label>
                                                            <div className="form-control-plaintext border rounded p-3 bg-light">
                                                                {businessChange.metaTitle || 'N/A'}
                                                            </div>
                                                        </div>

                                                        <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12 mb-3">
                                                            <label className="fw-bold text-muted mb-2">Meta Keyword</label>
                                                            <div className="form-control-plaintext border rounded p-3 bg-light">
                                                                {businessChange.metaKeyword || 'N/A'}
                                                            </div>
                                                        </div>

                                                        <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12 mb-3">
                                                            <label className="fw-bold text-muted mb-2">Meta Description</label>
                                                            <div className="form-control-plaintext border rounded p-3 bg-light">
                                                                {businessChange.metaDescription || 'N/A'}
                                                            </div>
                                                        </div>

                                                        <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12 mb-3">
                                                            <label className="fw-bold text-muted mb-2">Description</label>
                                                            <div className="form-control-plaintext border rounded p-3 bg-light" style={{ minHeight: '100px', whiteSpace: 'pre-wrap' }}>
                                                                {businessChange.about || 'N/A'}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Location */}
                                    <div className="row align-items-start g-4 mb-lg-5 mb-4">
                                        <div className="col-xl-12 col-lg-12 col-md-12">
                                            <div className="card rounded-3 shadow-sm">
                                                <div className="card-header py-4 px-4">
                                                    <h4 className="fs-5 fw-medium">
                                                        <BsGeoAlt className="text-primary me-2" />
                                                        Location
                                                    </h4>
                                                </div>
                                                <div className="card-body">
                                                    {businessChange.businessAddresses.latitude && businessChange.businessAddresses.longitude && (
                                                        <div className="row mb-4">
                                                            <div className="col-12">
                                                                <div className="border rounded p-2">
                                                                    <MapProvider>
                                                                        <MapComponent
                                                                            markers={[{
                                                                                id: businessData.id,
                                                                                position: {
                                                                                    lat: businessChange.businessAddresses.latitude,
                                                                                    lng: businessChange.businessAddresses.longitude
                                                                                },
                                                                                title: businessChange.name,
                                                                                address: businessChange.businessAddresses.address || '',
                                                                                phone: businessChange.primaryContactNumber || '',
                                                                                image: businessChange.logoImageUrl || '',
                                                                                category: getBusinessTypeName(businessChange.businessTypeId),
                                                                                reviewsCount: 0
                                                                            }]}
                                                                            mapHeight="400px"
                                                                            // center={{
                                                                            //     lat: businessChange.businessAddresses.latitude,
                                                                            //     lng: businessChange.businessAddresses.longitude
                                                                            // }}
                                                                            // zoom={15}
                                                                        />
                                                                    </MapProvider>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    )}

                                                    <div className="row">
                                                        <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12 mb-3">
                                                            <label className="fw-bold text-muted mb-2">Address</label>
                                                            <div className="form-control-plaintext border rounded p-3 bg-light">
                                                                {businessChange.businessAddresses.address || 'N/A'}
                                                            </div>
                                                        </div>

                                                        <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12 mb-3">
                                                            <label className="fw-bold text-muted mb-2">City</label>
                                                            <div className="form-control-plaintext border rounded p-3 bg-light">
                                                                {businessChange.businessAddresses.city || 'N/A'}
                                                            </div>
                                                        </div>

                                                        <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12 mb-3">
                                                            <label className="fw-bold text-muted mb-2">State</label>
                                                            <div className="form-control-plaintext border rounded p-3 bg-light">
                                                                {businessChange.businessAddresses.stateId || 'N/A'}
                                                            </div>
                                                        </div>

                                                        <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12 mb-3">
                                                            <label className="fw-bold text-muted mb-2">Country</label>
                                                            <div className="form-control-plaintext border rounded p-3 bg-light">
                                                                {businessChange.businessAddresses.countryId || 'N/A'}
                                                            </div>
                                                        </div>

                                                        <div className="col-xl-6 col-lg-6 col-md-12 col-sm-12 mb-3">
                                                            <label className="fw-bold text-muted mb-2">Zip Code</label>
                                                            <div className="form-control-plaintext border rounded p-3 bg-light">
                                                                {businessChange.businessAddresses.zipcode || 'N/A'}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Images & Gallery */}
                                    <div className="row align-items-start g-4 mb-lg-5 mb-4">
                                        <div className="col-xl-12 col-lg-12 col-md-12">
                                            <div className="card rounded-3 shadow-sm">
                                                <div className="card-header py-4 px-4">
                                                    <h4 className="fs-5 fw-medium">
                                                        <BsImages className="text-primary me-2" />
                                                        Logo & Gallery
                                                    </h4>
                                                </div>
                                                <div className="card-body">
                                                    <div className="row">
                                                        {businessChange.logoImageUrl && (
                                                            <div className="col-xl-6 col-lg-6 col-md-12 mb-4">
                                                                <label className="fw-bold text-muted mb-2">Logo</label>
                                                                <div className="border rounded p-3 bg-light text-center">
                                                                    <img 
                                                                        src={businessChange.logoImageUrl} 
                                                                        alt="Business Logo" 
                                                                        className="img-fluid rounded"
                                                                        style={{ maxHeight: '200px', objectFit: 'contain' }}
                                                                    />
                                                                </div>
                                                            </div>
                                                        )}

                                                        {businessChange.backgroundImage && (
                                                            <div className="col-xl-6 col-lg-6 col-md-12 mb-4">
                                                                <label className="fw-bold text-muted mb-2">Background Image</label>
                                                                <div className="border rounded p-3 bg-light text-center">
                                                                    <img 
                                                                        src={businessChange.backgroundImage} 
                                                                        alt="Background" 
                                                                        className="img-fluid rounded"
                                                                        style={{ maxHeight: '200px', objectFit: 'cover', width: '100%' }}
                                                                    />
                                                                </div>
                                                            </div>
                                                        )}

                                                        {businessChange.galleryImage && businessChange.galleryImage.length > 0 && (
                                                            <div className="col-xl-12 col-lg-12 col-md-12">
                                                                <label className="fw-bold text-muted mb-2">Gallery Images</label>
                                                                <div className="row g-3">
                                                                    {businessChange.galleryImage.map((image, index) => (
                                                                        <div key={index} className="col-xl-3 col-lg-4 col-md-6 col-sm-6">
                                                                            <div className="border rounded p-2 bg-light">
                                                                                <img 
                                                                                    src={image} 
                                                                                    alt={`Gallery ${index + 1}`} 
                                                                                    className="img-fluid rounded"
                                                                                    style={{ height: '150px', width: '100%', objectFit: 'cover' }}
                                                                                />
                                                                            </div>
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

                                    {/* Working Hours */}
                                    <div className="row align-items-start g-4 mb-lg-5 mb-4">
                                        <div className="col-xl-12 col-lg-12 col-md-12">
                                            <div className="card rounded-3 shadow-sm">
                                                <div className="card-header py-4 px-4">
                                                    <h4 className="fs-5 fw-medium">
                                                        <BsStopwatch className="text-primary me-2" />
                                                        Working Hours <span style={{ color: 'red' }}>*</span>
                                                    </h4>
                                                </div>
                                                <div className="card-body">
                                                    {businessChange.is24x7 ? (
                                                        <div className="alert alert-info">
                                                            <strong>This business is open 24/7</strong>
                                                        </div>
                                                    ) : null}
                                                    
                                                    <div className="table-responsive">
                                                        <table className="table table-bordered">
                                                            <thead className="table-light">
                                                                <tr>
                                                                    <th>Day</th>
                                                                    <th>Opening Time</th>
                                                                    <th>Closing Time</th>
                                                                </tr>
                                                            </thead>
                                                            <tbody>
                                                                {businessChange.workingHours.map((hour, index) => (
                                                                    <tr key={index}>
                                                                        <td className="fw-bold">{hour.day}</td>
                                                                        <td>{hour.openingTime || 'Closed'}</td>
                                                                        <td>{hour.closingTime || 'Closed'}</td>
                                                                    </tr>
                                                                ))}
                                                            </tbody>
                                                        </table>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Features */}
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
                                                    {businessChange.featuresId && businessChange.featuresId.length > 0 ? (
                                                        <div className="row">
                                                            {getFeatureNames(businessChange.featuresId).map((feature, index) => (
                                                                <div key={index} className="col-xl-4 col-lg-4 col-md-6 col-sm-6 mb-3">
                                                                    <div className="border rounded p-3 bg-light">
                                                                        <i className="bi bi-check-circle-fill text-success me-2"></i>
                                                                        {feature}
                                                                    </div>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    ) : (
                                                        <p className="text-muted">No features selected</p>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Menu Items */}
                                    {businessChange.menuItems && businessChange.menuItems.length > 0 && (
                                        <div className="row align-items-start g-4 mb-lg-5 mb-4">
                                            <div className="col-xl-12 col-lg-12 col-md-12">
                                                <div className="card rounded-3 shadow-sm">
                                                    <div className="card-header py-4 px-4">
                                                        <h4 className="fs-5 fw-medium">
                                                            <i className="bi bi-tags text-primary me-2"></i>
                                                            Menu Items
                                                        </h4>
                                                    </div>
                                                    <div className="card-body">
                                                        <div className="table-responsive">
                                                            <table className="table table-striped">
                                                                <thead>
                                                                    <tr>
                                                                        <th>Image</th>
                                                                        <th>Item Name</th>
                                                                        <th>Category</th>
                                                                        <th>Price</th>
                                                                    </tr>
                                                                </thead>
                                                                <tbody>
                                                                    {businessChange.menuItems.map((item, index) => (
                                                                        <tr key={index}>
                                                                            <td>
                                                                                {item.menuImage ? (
                                                                                    <img
                                                                                        src={item.menuImage}
                                                                                        alt={item.itemName}
                                                                                        className="img-thumbnail"
                                                                                        style={{ maxWidth: '60px', maxHeight: '60px', objectFit: 'cover' }}
                                                                                    />
                                                                                ) : (
                                                                                    <div className="bg-light border rounded d-flex align-items-center justify-content-center" style={{ width: '60px', height: '60px' }}>
                                                                                        <span className="text-muted">No Image</span>
                                                                                    </div>
                                                                                )}
                                                                            </td>
                                                                            <td>{item.itemName}</td>
                                                                            <td>{getMenuCategoryName(item.categoryId)}</td>
                                                                            <td>₹{item.itemPrice.toFixed(2)}</td>
                                                                        </tr>
                                                                    ))}
                                                                </tbody>
                                                            </table>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {/* Back Button */}
                                    <div className="row align-items-start g-4 mb-lg-5 mb-4">
                                        <div className="col-xl-12 col-lg-12 col-md-12">
                                            <button
                                                type="button"
                                                onClick={() => router.push('/business-reapproval-list')}
                                                className="btn btn-outline-secondary rounded-pill fw-medium"
                                            >
                                                <BsArrowLeftCircle className="me-2" /> Back to List
                                            </button>
                                        </div>
                                    </div>

                                    <div className="row align-items-start g-4">
                                        <div className="col-xl-12 col-lg-12 col-md-12">
                                            <p className="text-muted m-0">
                                                © {new Date().getFullYear()} BuzzUpp. Developed with{' '}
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