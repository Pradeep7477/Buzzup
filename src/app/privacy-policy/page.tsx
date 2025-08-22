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
            <NavbarLight />

            <section
                className="bg-grey position-relative"
                style={{ backgroundImage: `url('/img/liquor_store.jpg')`, backgroundSize: 'cover', backgroundPosition: 'center' }}
            >
                <div className="overlay"></div>
                <div className="container position-relative z-2">
                    <div className="row justify-content-start align-items-center">
                        <div className="col-xl-7 col-lg-9 col-md-12 col-sm-12 pt-lg-0 pt-5">
                            <div className="position-relative">
                                <h1 className="xl-heading text-white">Privacy Policy</h1>
                                <nav id="breadcrumbs" className="breadcrumbs">
                                    <ul>
                                        <li><Link href="/">Home</Link></li><MdArrowForwardIos className='ms-2' />
                                        <li>Privacy Policy</li>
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
                
                <h2>Privacy Policy</h2>
                <p><strong>Last updated on Aug 25, 2025</strong></p>

                <h4 className="fs-4">Applicability and Scope</h4>
                <p>Chugcart Private Limited and/or its affiliates (“Chugcart,” the “Company,” “we,” “us,” or “our”) respect your privacy and are committed to protecting it. This policy describes:</p>
                <ul>
                  <li>The types of information that Chugcart may collect from you when you access or use its websites, applications, and related services (collectively referred to as “Services”); and</li>
                  <li>Our practices for collecting, using, maintaining, protecting, and disclosing that information.</li>
                </ul>
                <p>This policy applies only to information collected by Chugcart through its Services, including email, text, and other electronic communications sent through or in connection with the Services.</p>
                <p>This policy does not cover data collected by third parties, such as bars, liquor stores, event organizers, or payment providers you interact with via Chugcart. We encourage you to review their respective privacy policies directly.</p>
                <p>By accessing or using Chugcart’s Services and/or registering for an account, you agree to this Privacy Policy and consent to the collection, use, disclosure, and protection of your personal information as described here. If you do not agree, you should not use Chugcart’s Services.</p>
                <p>This policy may be updated from time to time, and continued use of our Services after such changes shall constitute acceptance of the revised policy.</p>

                <h4 className="fs-4">Permissible Age</h4>
                <p>By using the Services, you represent and warrant that you are at least 21 years of age (the legal drinking age in most jurisdictions where Chugcart operates). If you are below 21, you may not use Chugcart’s Services, including browsing liquor stores, coupons, or events. We reserve the right to verify age and suspend or delete accounts found in violation.</p>

                <h4 className="fs-4">Scope</h4>
                <p>This Privacy Policy applies to all interactions with Chugcart’s Services, including:</p>
                <ul>
                  <li>End users browsing liquor, coupons, events, and stores</li>
                  <li>Businesses publishing listings, offers, or events</li>
                  <li>Event organizers hosting or promoting events</li>
                  <li>Contractors, employees, and service providers engaged by Chugcart</li>
                </ul>

                <h4 className="fs-4">Information We Collect</h4>
                <p>We collect both Personal Information and Other Information to operate and improve our Services.</p>

                <h5>1. Information You Provide</h5>
                <ul>
                  <li><strong>Account Details:</strong> Name, email, phone number, date of birth, and password.</li>
                  <li><strong>Business Information:</strong> Store, bar, or event organizer details, including licenses, addresses, and offers.</li>
                  <li><strong>Transactions:</strong> Coupon purchases, event bookings, or store interactions.</li>
                  <li><strong>User Content:</strong> Reviews, comments, images, uploaded listings, and public posts.</li>
                  <li><strong>Preferences:</strong> Liquor categories, price ranges, event preferences, saved searches.</li>
                  <li><strong>Communications:</strong> Feedback, customer support chats, promotional opt-ins, and surveys.</li>
                </ul>

                <h5>2. Information We Collect Automatically</h5>
                <ul>
                  <li><strong>Usage Data:</strong> Pages visited, coupons redeemed, time spent, searches made.</li>
                  <li><strong>Device Data:</strong> IP address, browser type, operating system, device identifiers.</li>
                  <li><strong>Location Data:</strong> If enabled, GPS or approximate location to display nearby liquor stores, bars, and events.</li>
                  <li><strong>Cookies & Tracking:</strong> To personalize promotions, save preferences, and analyze trends.</li>
                </ul>

                <h5>3. Information from Third Parties</h5>
                <ul>
                  <li><strong>Payment Providers:</strong> To process transactions securely.</li>
                  <li><strong>Event Partners:</strong> For booking confirmations.</li>
                  <li><strong>Social Logins (Google/Facebook):</strong> If you choose to sign in via third-party authentication.</li>
                </ul>

                <h4 className="fs-4">How We Use Your Information</h4>
                <ul>
                  <li>Verify age eligibility (21+)</li>
                  <li>Enable browsing, searching, and booking liquor, coupons, stores, and events</li>
                  <li>Allow businesses to publish and manage listings</li>
                  <li>Process payments and reservations</li>
                  <li>Communicate promotions, offers, and event updates</li>
                  <li>Improve Services through analytics and personalization</li>
                  <li>Comply with legal and regulatory requirements</li>
                </ul>

                <h4 className="fs-4">How We Share Your Information</h4>
                <p>We do not sell your personal information. However, we may share data:</p>
                <ul>
                  <li>With Businesses (bars, liquor stores, event organizers) for bookings, coupon redemptions, and promotions</li>
                  <li>With Payment Providers for secure transactions</li>
                  <li>With Service Providers (IT, hosting, analytics) bound by confidentiality agreements</li>
                  <li>With Legal Authorities if required for compliance, fraud prevention, or age verification</li>
                </ul>

                <h4 className="fs-4">Data Retention</h4>
                <p>We retain your data as long as your account is active or as required by law. If you delete your account, we will erase or anonymize your personal data, except where retention is legally necessary.</p>

                <h4 className="fs-4">Your Rights</h4>
                <ul>
                  <li>Access, correct, or delete your personal data</li>
                  <li>Opt-out of promotional communications</li>
                  <li>Request a copy of your data</li>
                  <li>Withdraw consent for processing (may limit Services)</li>
                </ul>

                <h4 className="fs-4">Security</h4>
                <p>We employ encryption, firewalls, and secure payment gateways. While we strive to protect your data, no online transmission is 100% secure. You use Chugcart at your own risk.</p>

                <h4 className="fs-4">Third-Party Links</h4>
                <p>Our Services may contain links to third-party websites. Chugcart is not responsible for their practices or content. Please review third-party privacy policies before sharing personal information.</p>

                <h4 className="fs-4">Changes to This Policy</h4>
                <p>We may update this Privacy Policy periodically. Any material changes will be posted here with a revised “Last Updated” date.</p>

                <h4 className="fs-4">Contact Us</h4>
                <p>If you have questions about this Privacy Policy, you may contact us at:</p>
                <p><strong>📧 Email:</strong> privacy@chugcart.com<br/>
                   <strong>📍 Address:</strong> Bhopal, India</p>

              </article>
            </div>
          </div>
        </div>
      </section>

            <FooterTop />
            <Footer />
            <BackToTop />
        </>
    )
}
