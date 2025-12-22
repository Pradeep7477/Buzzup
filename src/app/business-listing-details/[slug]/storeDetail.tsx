'use client';

import React, { Suspense, useEffect, useState } from 'react';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import { getBusinessById } from '@/app/services/business-services';

import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';

import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

import FeatureNav from '../../components/navbar/feature-nav';
import Descriptions from '../../components/business-list-details-data/business-descriptions';
import PricingTwo from '../../components/business-list-details-data/business-pricing-two';
import Products from '../../components/business-list-details-data/business-products';
import Features from '../../components/business-list-details-data/business-features';
import Galleries from '../../components/business-list-details-data/business-galleries';
import Maps from '../../components/business-list-details-data/business-maps';
import Reviews from '../../components/business-list-details-data/business-reviews';
import List from '../../components/business-list-details-data/business-list';
import SingleSidebarThree from '../../components/business-list-details-data/business-single-sidebar-three';
import FooterTop from '../../components/footer-top';
import Footer from '../../components/footer/footer';
import BackToTop from '../../components/back-to-top';

import { FiArrowRight, FiCopy } from 'react-icons/fi';
import { FaShareAlt, FaPhoneAlt, FaCheckCircle, FaStarHalfAlt } from 'react-icons/fa';
import { BsBriefcase, BsSendCheck, BsStarFill, BsStarHalf, BsX, BsCheckLg, BsTelephone, BsPatchPlus, BsPatchCheckFill } from 'react-icons/bs';
import NavbarLight from '@/app/components/navbar/navbar-light';
import { FaLocationDot, FaRegStar, FaStar } from 'react-icons/fa6';

interface Props {
  params: { id: any };
}

export default function BusinessListingDetails({ storeId }: { storeId: string }) {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <BusinessListingDetail storeId={storeId} />
    </Suspense>
  );
}
function BusinessListingDetail({ storeId }: { storeId: string }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const id = storeId;
  const [business, setBusiness] = useState<any>(null);
  const [showCallModal, setShowCallModal] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  let [isOpen, setisOpen] = useState<boolean>(false);
  let [currentImageIndex, setCurrentImageIndex] = useState<number>(0);

  let handleImageClick = (index: number) => {
    setCurrentImageIndex(index);
    setisOpen(true);
  };

  const [allImages, setAllImages] = useState<string[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      if (id) {
        try {
          const data = await getBusinessById(id as string);
          setBusiness(data);
          const imagesForSlider = [];
          if (data.backgroundImage) {
            imagesForSlider.push(data.backgroundImage);
          }
          if (data.logoImageUrl) {
            imagesForSlider.push(data.logoImageUrl);
          }
          if (data.galleryImage && data.galleryImage.length > 0) {
            imagesForSlider.push(...data.galleryImage);
          }
          // if (data.menuItems && data.menuItems.length > 0) {
          //   data.menuItems.forEach((item: any) => {
          //     if (item.menuImage) {
          //       imagesForSlider.push(item.menuImage);
          //     }
          //   });
          // }
          // if (data.businessCoupon && data.businessCoupon.length > 0) {
          //   data.businessCoupon.forEach((coupon: any) => {
          //     if (coupon.couponImage) {
          //       imagesForSlider.push(coupon.couponImage);
          //     }
          //   });
          // }
          setAllImages(imagesForSlider);
          const slides = imagesForSlider.map((image) => ({ src: image }));
        } catch (error) {
        }
      }
      setIsLoading(false);
    };
    fetchData();
  }, [id]);

  const slides = allImages.map((image) => ({ src: image }));

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: business?.name,
        text: `Check out ${business?.name} on our platform`,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  const handleCallClick = () => {
    setShowCallModal(true);
  };

  const claimBusiness = () => {
    setShowCallModal(true);
  };

  const handleCallNow = () => {
    if (business?.phone) {
      window.location.href = `tel:${business.phone}`;
    }
  };

  const copyPhoneNumber = async () => {
    const phoneNumber = business?.mobileNumber;

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(phoneNumber);
      }
      else {
        const textArea = document.createElement('textarea');
        textArea.value = phoneNumber;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        textArea.style.top = '-999999px';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();

        const successful = document.execCommand('copy');
        document.body.removeChild(textArea);

        if (!successful) {
          throw new Error('Failed to copy');
        }
      }

      setCopied(true);
      setTimeout(() => setCopied(false), 2000);

    } catch (err) {
    }
  };


  const formatPhoneNumber = (phone: string) => {
    if (!phone) return '';
    // Add spaces every 2 digits for better readability
    return phone.replace(/(\d{2})(?=\d)/g, '$1 ');
  };

  if (isLoading) return <div className="d-flex justify-content-center align-items-center min-vh-100">
    <div className="spinner-border text-primary" role="status">
      <span className="visually-hidden">Loading...</span>
    </div>
  </div>;

  if (!business) return <p className="text-center py-5">No business found.</p>;

  return (
    <>
      <NavbarLight />

      <section className="py-0">
        <div className="container-fluid p-0">
          <div className="row align-items-start">
            <div className="col-xl-12 col-lg-12 col-md-12 col-12">
              <div className="owl-carousel owl-theme galleryslide">
                {allImages.length > 0 ? (
                  <Swiper
                    slidesPerView={2.5}
                    spaceBetween={0}
                    modules={[Autoplay]}
                    loop={true}
                    autoplay={{ delay: 2000, disableOnInteraction: false, }}
                    breakpoints={{
                      320: { slidesPerView: 1 },
                      640: { slidesPerView: 2 },
                      1024: { slidesPerView: 2 },
                      1440: { slidesPerView: 2.5 },
                    }}
                  >
                    {allImages.map((item, index) => {
                      return (
                        <SwiperSlide className="gallery-slides" key={index}>
                          <Link href="#" onClick={() => handleImageClick(index)} className="mfp-gallery">
                            <Image
                              src={item || ""}
                              width={0}
                              height={0}
                              sizes='100vw'
                              style={{ width: '100%', height: '600px', objectFit: 'cover' }}
                              className="img-fluid"
                              alt={`${business.name} image ${index + 1}`}
                            />
                          </Link>
                        </SwiperSlide>
                      )
                    })}
                  </Swiper>
                ) : (
                  <div className="text-center py-5">
                    <p>No images available</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Lightbox open={isOpen} close={() => setisOpen(false)} slides={slides} index={currentImageIndex} />

      <section className="position-relative py-4 bg-white">
        <div className="container">
          <div className="row align-items-start">
            <div className="col-xl-12 col-lg-12 col-md-12 col-12">
              <div className="mainlistingInfos">
                <div className="d-flex align-items-center justify-content-between flex-wrap gap-3">
                  <div className="firstColumn">
                    <div className="listingFirstinfo d-flex align-items-center justify-content-start gap-3 flex-wrap">
                      <div className="listingCaptioninfo">
                        <div className="propertyTitlename d-flex align-items-center gap-2 mb-1">
                          <h3 className="fw-semibold mb-0">{business.name}</h3>

                          {business.isClaimed && (
                            <span className="badge bg-success d-flex align-items-center gap-1">
                              <BsPatchCheckFill size={14} />
                              Verified
                            </span>
                          )}
                        </div>



                        <div className="listingsbasicInfo">
                          <div className="d-flex align-items-center justify-content-start flex-wrap gap-2">
                            <div className="flexItem me-2">
                              <span className="text-md fw-medium d-flex align-items-center">
                                <FaLocationDot className="me-2" />
                                {business.businessAddress.city}, {business.businessAddress.address}
                              </span>
                            </div>
                            <div className="flexItem me-2">
                              <span className="text-md text-success fw-medium d-flex align-items-center">
                                <BsBriefcase className="me-2" />
                                {business.email}
                              </span>
                            </div>

                          </div>
                        </div>
                        {/* Rating Section */}
                        {business?.averageRattings > 0 && (
                          <div className="d-flex align-items-center gap-2 mt-1">
                            <div className="rating-stars d-flex align-items-center">
                              {[1, 2, 3, 4, 5].map((star) => (
                                <span key={star}>
                                  {business.averageRattings >= star ? (
                                    <FaStar className="text-warning me-1" />
                                  ) : business.averageRattings >= star - 0.5 ? (
                                    <FaStarHalfAlt className="text-warning me-1" />
                                  ) : (
                                    <FaRegStar className="text-warning me-1" />
                                  )}
                                </span>
                              ))}
                            </div>

                            <span className="fw-semibold text-dark">
                              {business.averageRattings.toFixed(1)}
                            </span>

                            {/* <span className="text-muted text-sm">
                              / 5
                            </span> */}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="lastColumn">
                    <div className="d-flex align-items-center justify-content-md-end flex-wrap gap-3">
                      <button
                        type="button"
                        className="btn px-4 btn-whites text-primary fw-medium d-flex align-items-center"
                        onClick={handleShare}
                      >
                        <FaShareAlt className="me-2" />
                        Share
                      </button>
                      <button
                        type="button"
                        className="btn px-4 btn-primary fw-medium d-flex align-items-center"
                        onClick={handleCallClick}
                      >
                        <FaPhoneAlt className="me-2" />
                        Call
                      </button>

                      {/* {!business.isClaimed && (
                        <Link
                          href={{
                            pathname: '/claim-business',
                            query: {
                              businessName: business.name,
                              businessId: business.id
                            }
                          }}
                          className="btn px-4 btn-primary fw-medium d-flex align-items-center"
                          style={{
                            borderRadius: '50px',
                            textDecoration: 'none',
                            transition: 'all 0.3s ease'
                          }}
                        >
                          Claim this Store
                        </Link>
                      )} */}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* <section
        className="bg-cover position-relative ht-500 py-0"
        style={{ backgroundImage: `url(${business.backgroundImage})` }}
        data-overlay="4"
      >
        <div className="container h-100">
          <div className="row align-items-start">
            <div className="col-xl-12 col-lg-12 col-md-12 col-12">
              <div className="mainlistingInfo">
                <div className="d-flex align-items-end justify-content-between flex-wrap gap-3">
                  <div className="firstColumn">
                    <div className="listingFirstinfo d-flex align-items-center justify-content-start gap-3 flex-wrap">
                      <div className="listingAvatar">
                        <Link href="#" className="d-block">
                          <Image
                            src={business.logoImageUrl}
                            width={95}
                            height={95}
                            className="img-fluid rounded-3"
                            alt="Avatar"
                          />
                        </Link>
                      </div>
                      <div className="listingCaptioninfo">
                        <div className="propertyTitlename d-flex align-items-center gap-2 mb-1">
                          <h2 className="fw-semibold text-light mb-0">{business.name}</h2>
                          <span className="verified mt-1">
                            <img src="/img/tick.svg" className="img-fluid" width="22" alt="Verified Listing" />
                          </span>
                        </div>
                        <div className="listingsbasicInfo">
                          <div className="d-flex align-items-center justify-content-start flex-wrap gap-2">
                            <div className="flexItem me-2">
                              <span className="text-md fw-medium text-light d-flex align-items-center">
                                <FaLocationDot className="me-2" />
                                {business.businessAddress.city}, {business.businessAddress.address}
                              </span>
                            </div>
                            <div className="flexItem me-2">
                              <span className="text-md fw-medium text-light d-flex align-items-center">
                                <BsBriefcase className="me-2" />
                                {business.email}
                              </span>
                            </div>
                            <div className="flexItem">
                              <div className="d-flex align-items-center justify-content-start gap-2">
                                <div className="d-flex align-items-center justify-content-start gap-1">
                                  <BsStarFill className="text-warning text-sm" />
                                  <BsStarFill className="text-warning text-sm" />
                                  <BsStarFill className="text-warning text-sm" />
                                  <BsStarFill className="text-warning text-sm" />
                                  <BsStarHalf className="text-warning text-sm" />
                                </div>
                                <span className="text-md fw-medium text-light">(4.6k Reviews)</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="lastColumn">
                    <div className="d-flex align-items-center justify-content-md-end flex-wrap gap-3">
                      <button
                        type="button"
                        className="btn px-4 btn-whites text-primary fw-medium d-flex align-items-center"
                        onClick={handleShare}
                      >
                        <FaShareAlt className="me-2" />
                        Share
                      </button>
                      <button
                        type="button"
                        className="btn px-4 btn-primary fw-medium d-flex align-items-center"
                        onClick={handleCallClick}
                      >
                        <FaPhoneAlt className="me-2" />
                        Call
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section> */}

      {/* <FeatureNav /> */}

      <section className="gray-simple pt-4 pt-xl-5">
        <div
          data-bs-spy="scroll"
          data-bs-target="#scrollphyNav"
          data-bs-smooth-scroll="true"
          className="scrollspy-example"
          tabIndex={0}
        >
          <div className="m-4">
            <div className="row align-items-start">
              <div className="col-xl-8 col-lg-8 col-md-12 col-sm-12">
                <Descriptions business={business} />
                <Galleries images={business.galleryImage} />
                {/* {business.menuItems && business.menuItems.length > 0 && (
                  <Products menuItems={business.menuItems} />
                )} */}
                <Features business={business} />
                <Reviews businessId={business.id} />
                {/* <List businessTypeId={business.businessTypeId} /> */}
              </div>
              <div className="col-xl-4 col-lg-4 col-md-12 col-sm-12">
                <SingleSidebarThree businessData={business} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <FooterTop />
      <Footer />
      <BackToTop />

      {/* Call Modal */}
      {showCallModal && (
        <div className="modal show d-block" tabIndex={-1} style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header border-0 flex-column align-items-start">
                <h5 className="modal-title fw-semibold">Call</h5>
                <small className="text-muted">{business.name}</small>
                <button
                  type="button"
                  className="btn-close position-absolute end-0 top-0 me-3 mt-3"
                  onClick={() => setShowCallModal(false)}
                ></button>
              </div>

              <div className="modal-body text-center py-4">
                <div className="phone-number-display mb-4">
                  <div className="d-flex align-items-center justify-content-center gap-3">
                    <div className="flex-grow-1">
                      <div className="d-inline-block bg-light p-2 rounded">
                        <code className="fs-4">{formatPhoneNumber(business?.mobileNumber)}</code>
                      </div>
                    </div>
                    <button
                      type="button"
                      className={`btn ${copied ? 'btn-success' : 'btn-primary'} btn-sm d-flex align-items-center`}
                      onClick={copyPhoneNumber}
                    >
                      {copied ? (
                        <>
                          <BsCheckLg className="me-1" /> Copied!
                        </>
                      ) : (
                        <>
                          <FiCopy className="me-1" /> Copy
                        </>
                      )}
                    </button>
                  </div>
                  {copied && (
                    <div className="text-success mt-2 small">
                      <BsCheckLg className="me-1" /> Phone number copied to clipboard!
                    </div>
                  )}
                </div>
                {/* <div className="d-flex gap-3 justify-content-center">
                  <button
                    type="button"
                    className="btn btn-outline-secondary px-4"
                    onClick={() => setShowCallModal(false)}
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    className="btn btn-primary px-4 d-flex align-items-center"
                    onClick={handleCallNow}
                  >
                    <FaPhoneAlt className="me-2" />
                    Call Now
                  </button>
                </div> */}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Message Modal (existing) */}
      <div className="modal modal-lg fade" id="messageModal" tabIndex={-1} aria-labelledby="messageModalLabel" aria-hidden="true">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header bg-light border-0 px-md-5 d-flex justify-content-between">
              <h4 className="modal-title fw-medium" id="messageModalLabel">
                Send Message
              </h4>
              <Link href="#" data-bs-dismiss="modal" aria-label="Close" className="square--40 circle bg-light-danger text-danger">
                <BsX />
              </Link>
            </div>
            <div className="modal-body p-md-5">
              <div className="messageForm">
                <div className="form-group form-border">
                  <textarea className="form-control" placeholder="Type your Message"></textarea>
                </div>
                <button type="button" className="btn btn-primary fw-medium px-md-5">
                  Send message <FiArrowRight className="ms-2" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}