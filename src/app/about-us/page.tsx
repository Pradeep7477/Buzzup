"use client"
import React from 'react'
import Link from 'next/link'

import CountUp from 'react-countup'

import { counterData } from '../data/data'

import { MdArrowForwardIos } from 'react-icons/md'
import { BsCaretRight, BsPlayCircleFill } from 'react-icons/bs'

import NavbarLight from '../components/navbar/navbar-light'
import ClientOne from '../components/client-one'
import TeamOne from '../components/team-one'
import FooterTop from '../components/footer-top'
import Footer from '../components/footer/footer'
import BackToTop from '../components/back-to-top'
import Image from 'next/image'
import { IconType } from 'react-icons'
import { BsMap, BsGraphUp, BsPeople } from "react-icons/bs";
import WorkingProcess from '../components/working-process'
import JoinBuzzUpp from '../components/buzzupp-process'

const workData = [
    {
        icon: BsMap,
        title: "Accessibility",
        description:
            "Find what’s nearby, discover what’s new and relevant. Easily navigate to venues and experiences."
    },
    {
        icon: BsGraphUp,
        title: "Growth",
        description:
            "Present your beers or offerings the right way with tools to reach and engage audiences effectively."
    },
    {
        icon: BsPeople,
        title: "Community",
        description:
            "Creating a space where drink lovers, party-goers, and venues come together."
    }
];

interface CounterData {
    number: number;
    symbol: string;
    title: string;
}

interface WorkData {
    icon: IconType;
    title: string;
    desc: string;
}

export default function AboutUs() {
    return (
        <>
            <NavbarLight />

            <section className="bg-cover position-relative" data-overlay="5">
                <video
                    style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                    }}
                    src="/img/Web-video chugcart.mp4"
                    autoPlay
                    loop
                    muted
                    playsInline
                />
                <div className="container">
                    <div className="row justify-content-center align-items-center">
                        <div className="col-xl-7 col-lg-9 col-md-12 col-sm-12">
                            <div className="position-relative text-center mb-5 pt-5 pt-lg-0">
                                <h1 className="text-light mt-2 xl-heading">About BuzzUpp</h1>
                                {/* <nav id="breadcrumbs" className="breadcrumbs light">
                                    <ul>
                                        <li><Link href="#">Home</Link></li><MdArrowForwardIos className='ms-2' />
                                        <li><Link href="#">Pages</Link></li><MdArrowForwardIos className='ms-2' />
                                        <li >About Us</li>
                                    </ul>
                                </nav> */}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="pb-5">
                <div className="container">
                    <div className="row">
                        {/* <div className="row justify-content-center align-items-center">
                            <div className="col-xl-10 col-lg-11 col-md-12 col-sm-12">
                                <div className="secHeading-wrap text-center">
                                    <h3 className="sectionHeading">Find Buzz  <span className="text-primary"> Anytime, Anywhere</span></h3>
                                    <p>Explore our work process step by step and our mission</p>
                                </div>
                            </div>
                        </div> */}
                        <div className="row justify-content-between align-items-center g-4 mb-5">
                            <div className="col-xl-5 col-lg-5 col-md-6 col-sm-12">
                                <div className="missionImg">
                                    <Image src="/img/liquor-2703076.jpg" width={0} height={0} sizes='100vw' style={{ width: '100%', height: '100%' }} className="img-fluid" alt="" />
                                </div>
                            </div>
                            <div className="col-xl-6 col-lg-6 col-md-6 col-sm-12">
                                <div className="missioncaps">
                                    <div className="d-block mb-4">
                                        <div className="d-flex align-items-start mb-2">
                                            <span className="badge badge-xs badge-success rounded-pill">Our Vibe</span>
                                        </div>
                                        <div className="secHeading-wrap">
                                            <h3 className="sectionHeading">Find Buzz  <span className="text-primary"> Anytime, Anywhere</span></h3>
                                            <p>We help you discover verified bars, pubs, & parties near you.</p>
                                        </div>
                                    </div>
                                    <p>
                                        The BuzzUpp platform was founded to help buzz lovers discover the best nearby drink, party, or night out. We designed and developed a single platform where discovering bars, pubs, liquor stores, craft breweries, cocktail lounges & live events feel effortless.
                                    </p>
                                    <p>
                                        What started as an idea to simplify bar hopping has grown into a navigator for anyone who wants to explore their city after dark. And for businesses, it’s a chance to be seen, heard, and celebrated by the very people looking for them. From verified listings and real photos to menus, reviews, and booking options, we’ve built BuzzUpp to make planning a night out as enjoyable as the mood and vibe itself.
                                    </p>
                                    <div className="d-flex align-items-start justify-content-md-start justify-content-center mt-4">
                                        <Link href="/contact-us" className="btn btn-light-primary rounded-pill px-5">Get In Touch</Link>
                                    </div>
                                </div>
                            </div>

                        </div>

                        {/* <div className="row justify-content-between align-items-center g-4 border-top">
                            {counterData.map((item: CounterData, index: number) => {
                                return (
                                    <div className="col-xl-3 col-lg-3 col-md-6 col-sm-6 col-6" key={index}>
                                        <div className="counter-wrap text-center">
                                            <h2 className="mb-0"><CountUp className="ctr text-primary me-1" end={item.number} />{item.symbol}</h2>
                                            <p className="m-0">{item.title}</p>
                                        </div>
                                    </div>
                                )
                            })}
                        </div> */}
                    </div>
                </div>
            </section>


            <section className="relative py-20 bg-gray-50">
                <div className="container mx-auto px-4">

                    {/* Section Heading */}
                    <div className="text-center max-w-2xl mx-auto mb-16">
                        <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
                            A Note from <span className="text-primary">Our Founder</span>
                        </h2>
                        <p className="text-gray-600 text-lg sm:text-xl">
                            Sharing the vision that drives BuzzUpp forward.
                        </p>
                    </div>

                    <div className="bg-white shadow-xl rounded-3xl flex flex-col md:flex-row items-center gap-10 p-8 md:p-16">

                        {/* Quote Section */}
                        <div className="w-full md:w-8/12 text-center md:text-left relative">
                            <blockquote className="text-gray-800 italic text-lg sm:text-xl leading-relaxed relative pl-10 md:pl-14">
                                <span className="text-primary-100 text-6xl absolute -left-6 top-0 md:-left-10 md:top-0">“</span>
                                Every city has its unique buzz, and I want BuzzUpp to be the bridge that helps people feel it, live it, and remember it.
                                From the very beginning, my vision has been to connect people and places — and communities — with the culture they create together,
                                through one simple platform. I’m excited and confident for the journey ahead. Wherever your next buzz takes you, I hope BuzzUpp helps you find it faster and enjoy it conveniently.
                            </blockquote>

                            {/* <div className="mt-6 md:mt-8 flex items-center justify-center md:justify-start gap-3">
                                <img
                                    src="/img/founderImg.png"
                                    alt="Sonika Vishwakarma"
                                    className="w-14 h-14 md:w-16 md:h-16 rounded-full object-cover shadow-lg border-2 border-primary-100"
                                />
                                <div>
                                    <p className="text-gray-900 font-semibold text-lg">— Sonika Vishwakarma</p>
                                    <p className="text-gray-600 text-sm md:text-base">Founder & CEO, BuzzUpp</p>
                                </div>
                            </div> */}
                            <div className="reviewsers d-flex flex-column mt-5">
                                <div className="d-flex align-items-center flex-column flex-thumbes gap-2">
                                    <div className="revws-pic">
                                        <Image
                                            src="/img/founderImg.png"
                                            width={0}
                                            height={0}
                                            sizes="100vw"
                                            style={{ width: '150px', height: '150px' }}
                                            className="img-fluid circle"
                                            alt=""
                                        />
                                    </div>
                                    <div className="revws-caps text-center">
                                        <p className="text-gray-900 font-semibold text-lg">— Sonika Vishwakarma</p>
                                        <p className="text-gray-600 text-sm md:text-base">Founder & CEO, BuzzUpp</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </section>



            <section>
                <div className="container">
                    {/* Section Heading */}
                    <div className="row justify-content-center align-items-center">
                        <div className="col-xl-10 col-lg-11 col-md-12 col-sm-12">
                            <div className="secHeading-wrap text-center">
                                <h3 className="sectionHeading">
                                    We’re More Than a <span className="text-primary">Map</span>
                                </h3>
                                <p>BuzzUpp connects people to experiences and venues to their audiences.</p>
                            </div>
                        </div>
                    </div>

                    {/* Process Cards */}
                    <div className="row justify-content-center g-md-5 g-4">
                        {workData.map((item, index) => {
                            const Icon = item.icon;
                            return (
                                <div className="col-xl-4 col-lg-4 col-md-6" key={index}>
                                    <div className="processWrap px-xl-4">
                                        <div className="text-center">
                                            <div className="processIcons d-block mb-4">
                                                <div className="Icons fs-2 text-primary">
                                                    <Icon />
                                                </div>
                                            </div>
                                            <div className="processCaps">
                                                <h4 className="fw-medium">{item.title}</h4>
                                                <p className="m-0">{item.description}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}

                        {/* View More Button */}
                        <div className="col-xl-12 col-lg-12 col-md-12">
                            <div className="d-flex align-items-center justify-content-center mt-4">
                                <a href="#" className="btn btn-light-primary rounded-pill px-5">
                                    View More Details <BsCaretRight className="ms-2" />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <JoinBuzzUpp />
            <section className="bg-cover" style={{ backgroundColor: '#ffffff' }} data-overlay="5">
                <video
                    style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                    }}
                    src="/img/liquor_video_3.mp4"
                    autoPlay
                    muted
                    loop
                    playsInline
                    controls
                    disablePictureInPicture
                    controlsList="nodownload nofullscreen noremoteplayback"
                />
                <div className="container">
                    <div className="row">
                        <div className="row justify-content-center align-items-center mb-5">
                            <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12">
                                <div className="position-relative text-center py-5">
                                    <div className="promoTitle d-flex align-items-center justify-content-center">
                                        <span className="badge badge-xs badge-transparent rounded-pill">
                                            Need Help with Listing?
                                        </span>
                                    </div>
                                    <div className="promoHeading mb-5 mt-4">
                                        <h2 className="text-light">The BuzzUpp team is happy to support your business!</h2>
                                    </div>
                                    <div className="promoButtons">
                                        <button type="button" className="btn btn-whites fw-medium rounded-pill px-4">
                                            Register Today
                                        </button>
                                    </div>
                                </div>

                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* <section className="bg-light">
                <div className="container">
                    <div className="row align-items-center justify-content-center">
                        <div className="col-xl-7 col-lg-8 col-md-11 col-sm-12">
                            <div className="secHeading-wrap text-center">
                                <h3 className="sectionHeading">Our Great <span className="text-primary">Reviews</span></h3>
                                <p>Our cliens love our services and give great & positive reviews</p>
                            </div>
                        </div>
                    </div>
                    <ClientOne />
                </div>
            </section>

            <section>
                <div className="container">
                    <div className="row align-items-center justify-content-center">
                        <div className="col-xl-7 col-lg-8 col-md-11 col-sm-12">
                            <div className="secHeading-wrap text-center">
                                <h3 className="sectionHeading">Meet Our Great <span className="text-primary">Experts</span></h3>
                                <p>Explore our team and contact for any types of help if you needs.</p>
                            </div>
                        </div>
                    </div>
                    <TeamOne />
                </div>
            </section> */}

            <FooterTop />
            <Footer />
            <BackToTop />
        </>
    )
}
