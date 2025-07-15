import React from 'react'
import Link from 'next/link'

import NavbarLight from '../components/navbar/navbar-light'
import FooterTop from '../components/footer-top'
import Footer from '../components/footer/footer'
import BackToTop from '../components/back-to-top'

import { MdArrowForwardIos } from 'react-icons/md'

export default function PrivacyPolicy() {
  return (
    <>
        <NavbarLight/>

        <section className="bg-grey"  style={{ backgroundImage: `url('/img/liquor_store.jpg')` }}>
            <div className="container">
                <div className="row justify-content-start align-items-center">
                    <div className="col-xl-7 col-lg-9 col-md-12 col-sm-12 pt-lg-0 pt-5">
                        <div className="position-relative">
                            <h1 className="xl-heading">Privacy Policy</h1>
                            <nav id="breadcrumbs" className="breadcrumbs">
                                <ul>
                                    <li><Link href="#">Home</Link></li><MdArrowForwardIos className='ms-2'/>
                                    <li><Link href="#">Pages</Link></li><MdArrowForwardIos className='ms-2'/>
                                    <li>Privacy</li>
                                </ul>
                            </nav>
                        </div>
                    </div>
                </div>
            </div>
        </section> 

     <section>
    <div className="container">
        <div className="row justify-content-start g-4">
            <div className="col-xl-10 col-lg-12 col-md-12">
                <article className="article">
                    <h2>Privacy & Policy</h2>
                    <p>When visiting, registering, or making a reservation on our site, you may be asked to provide details such as your name, email address, phone number, location, or billing information. These details help us enhance your experience—whether it’s confirming table bookings, sending event updates, or processing online orders for drinks and merchandise. We also use this data to verify your identity, respond to inquiries, and comply with legal requirements like age verification for alcohol-related services.</p>

                    <h4 className="fs-4">Google Analytics</h4>
                    <p>We use Google Analytics to track how users interact with our website so we can improve the content, functionality, and performance. It helps us understand what type of content or events our guests enjoy most. This data is aggregated and does not identify individual users personally.</p>

                    <h4 className="fs-4">Who We Share Your Data With</h4>
                    <p>Your data may be shared with third-party vendors who help us run our bar or club operations—like event ticketing, payment processors, and delivery partners. These partners only receive the data necessary to perform their functions and are bound by confidentiality agreements.</p>

                    <h4 className="fs-4">Embedded Content from Other Websites</h4>
                    <p>Our website may include embedded content (e.g., videos, images, Instagram or Facebook posts) from other platforms. Embedded content behaves the same way as if you visited the other site directly and may collect data or use cookies independently.</p>

                    <h4 className="fs-4">How Long We Retain Your Data</h4>
                    <p>We retain customer data only as long as needed for the purpose for which it was collected—such as reservations, customer support, or legal compliance. Once the data is no longer required, it is securely deleted or anonymized.</p>

                    <h4 className="fs-4">Changes to This Privacy Policy</h4>
                    <p>We may occasionally update this privacy policy to reflect changes in our services, legal obligations, or customer feedback. We encourage you to periodically review this page to stay informed about how we are protecting your information.</p>
                </article>
            </div>
        </div>
    </div>
</section>


        <FooterTop/>
        <Footer/>
        <BackToTop/>
    </>
  )
}
