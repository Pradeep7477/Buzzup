import React from 'react'
import Link from 'next/link'
import Image from 'next/image'

import { FaLinkedin } from 'react-icons/fa6'
import { BsGeoAltFill, BsTelephoneOutbound } from 'react-icons/bs'
import { FaFacebookF, FaHeart, FaInstagram, FaTwitter } from 'react-icons/fa'

import { footerLink1, footerLink2, footerLink3 } from '../../data/data'

export default function Footer() {
    return (
        <footer className="footer skin-dark-footer">
            <div className="container-fluid">
                <div className="row">
                    
                    {/* Brand & About */}
                    <div className="col-12 col-md-5 col-lg-12 col-xl-4">
                        <div className="footer-widget pe-xl-4 mb-5">
                            <div className="footerLogo">
                                <Image 
                                    src='/img/brandlogo-chugcart (2).png' 
                                    width={0} 
                                    height={0} 
                                    sizes='100vw' 
                                    style={{ width: '160px', height: 'auto' }} 
                                    className="img-fluid" 
                                    alt="Chugcart Logo" 
                                />
                            </div>
                            <div className="footerText">
                                <p className='footerText'>
                                    © {new Date().getFullYear()} Chugcart. All rights reserved.  
                                    <br />
                                    Developed with <FaHeart className="ms-1 text-danger"/> by 
                                    <Link href="https://www.solzit.com/" className="text-primary footerText"> Soluzione IT Services</Link>
                                </p>
                            </div>
                            <div className="footerSocialwrap">
                                <ul className="footersocial">
                                    <li><Link href="https://www.facebook.com/chugcart" className="social-link"><FaFacebookF /></Link></li>
                                    <li><Link href="https://x.com/chugcart" className="social-link"><FaTwitter /></Link></li>
                                    <li><Link href="https://www.instagram.com/chugcart" className="social-link"><FaInstagram /></Link></li>
                                    <li><Link href="https://www.linkedin.com/company/chugcart" className="social-link"><FaLinkedin /></Link></li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Community */}
                    <div className="col-6 col-md-4 offset-md-3 col-lg-3 offset-lg-0 col-xl-2">
                        <div className="footer-widget mb-5 mb-md-5 mb-lg-0">
                            <h4 className="widget-title text-pri">Community</h4>
                            <ul className="footer-menu">
                                {footerLink1.map((item, index) => (
                                    <li key={index}><Link href={item.href}>{item.label}</Link></li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* Getting Started */}
                    <div className="col-6 col-md-4 col-lg-3 col-xl-2">
                        <div className="footer-widget mb-5 mb-md-5 mb-lg-0">
                            <h4 className="widget-title">Getting Started</h4>
                            <ul className="footer-menu">
                                {footerLink2.map((item, index) => (
                                    <li key={index}><Link href={item.href}>{item.label}</Link></li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* Business */}
                    <div className="col-6 col-md-4 col-lg-3 col-xl-2">
                        <div className="footer-widget">
                            <h4 className="widget-title">Chugcart Business</h4>
                            <ul className="footer-menu">
                                {footerLink3.map((item, index) => (
                                    <li key={index}><Link href={item.href}>{item.label}</Link></li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* Contact */}
                    <div className="col-6 col-md-4 col-lg-3 col-xl-2">
                        <div className="footer-widget">
                            <h4 className="widget-title">Get In Touch</h4>
                            <div className="contactInfowrap">

                                <div className="singleinfo">
                                    <div className="icons"><BsGeoAltFill /></div>
                                    <div className="caps">
                                        <h5 className="title">Chugcart Pvt. Ltd.<br />Bhopal, India</h5>
                                        <p className="subs">Head Office</p>
                                    </div>
                                </div>

                                <div className="singleinfo">
                                    <div className="icons"><BsTelephoneOutbound /></div>
                                    <div className="caps">
                                        <h5 className="title">+91-XXXXXXXXXX</h5>
                                        <p className="subs">Mon - Sat 10am - 6PM</p>
                                    </div>
                                </div>

                                <div className="singleinfo">
                                    <div className="icons"><i className="far fa-envelope"></i></div>
                                    <div className="caps">
                                        <h5 className="title">support@chugcart.com</h5>
                                        <p className="subs">Customer Support</p>
                                    </div>
                                </div>

                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    )
}
