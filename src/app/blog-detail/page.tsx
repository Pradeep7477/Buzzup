import React from 'react'
import Link from 'next/link'
import BlogSidebar from '../components/blog-sidebar'
import FooterTop from '../components/footer-top'
import Footer from '../components/footer/footer'
import BackToTop from '../components/back-to-top'

import { MdArrowForwardIos } from 'react-icons/md'
import { FaQuoteLeft, FaQuoteRight, FaThumbsDown, FaThumbsUp } from 'react-icons/fa6'
import { BsReply } from 'react-icons/bs'
import Image from 'next/image'
import NavbarLight from '../components/navbar/navbar-light'

export default function BlogDetail() {
    return (

        <div className='bg-light'>
                   <NavbarLight />
            <section>
                <div className="container">
                    <div className="row justify-content-start align-items-center">
                        <div className="col-xl-7 col-lg-9 col-md-12 col-sm-12 pt-lg-0 pt-5">
                            <div className="position-relative">
                                <h1 className="xl-heading">Latest Article</h1>
                                <nav id="breadcrumbs" className="breadcrumbs">
                                    <ul>
                                        <li><Link href="#">Home</Link></li><MdArrowForwardIos className='ms-2' />
                                        <li><Link href="#">Blog</Link></li><MdArrowForwardIos className='ms-2' />
                                        <li>Blog Detail</li>
                                    </ul>
                                </nav>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="pt-0">
                <div className="container">
                    <div className="row g-4">
                        <div className="col-xl-8 col-lg-8 col-md-8 col-sm-12">
                            <div className="blogDetails d-flex align-items-start gap-4 flex-column w-100">
                                <div className="card shadow-sm w-100">
                                    <div className="blogThumb">
                                        <Image src="/img/store-highlight-1.jpg" width={0} height={0} sizes='100vw' style={{ width: '100%', height: 'auto' }} className="img-fluid" alt="Blog Thumb" />
                                    </div>
                                    <div className="card-body">
                                        <div className="d-inline-flex mb-2">
                                            <span className="badge badge-xs badge-primary rounded-pill">Nightlife & Business</span>
                                        </div>
                                        <h1 className="fs-3">How to Create a Thriving Bar or Nightclub Experience in 2025</h1>
                                        <div className="d-flex align-items-center justify-content-start flex-wrap gap-3 mb-3">
                                            <div>By <Link href="#" className="link">Alexa Moreno</Link></div>
                                            <div>15 July 2025</div>
                                            <div><Link href="#" className="link">18 Comments</Link></div>
                                        </div>

                                        <p>Running a successful bar or nightclub is more than just pouring drinks and playing music. In 2025, customer expectations are higher than ever. From curated playlists to immersive lighting and unique cocktails, the vibe you create makes all the difference.</p>

                                        <p>Venue owners are now investing in mood-based lighting, interactive DJ booths, signature drinks, and themed nights. It's not just about the party anymore—it's about the experience. People want to walk in and instantly feel the atmosphere resonate with their energy.</p>

                                        <blockquote className="bg-light-primary rounded text-center p-3 p-md-4 my-4">
                                            <h6 className="fw-normal lh-base">
                                                <FaQuoteLeft className="me-2" />
                                                A memorable night starts with the vibe. Curate it, amplify it, and let the people make it magical.
                                                <FaQuoteRight className="ms-2" />
                                            </h6>
                                            <div className="blockquote-footer mb-0 fs-6 mt-3 text-primary fw-medium">Rico DeNiro, Club Owner NYC</div>
                                        </blockquote>

                                        <p>Marketing also plays a huge role. Utilize social media for weekly highlights, collaborations with influencers, and online reservations. Promote drink specials, guest DJs, and exclusive events to keep people excited and engaged.</p>

                                        <p>Don’t underestimate the power of customer reviews and community. Engaging with feedback helps improve the experience and build a loyal crowd. Happy guests become your best promoters.</p>

                                        <p>Finally, safety and accessibility must be a priority. Proper security, inclusive entry policies, and staff trained in crowd management can ensure every night ends on a high note—for you and your patrons.</p>
                                    </div>


                                    <div className="card-footer border-top bg-white">
                                        <div className="d-md-flex justify-content-between align-items-center">
                                            <h6 className="mb-0">Was this article helpful?</h6>
                                            <small className="py-3 p-md-0 d-block">40 out of 84 found this helpful</small>
                                            <div className="btn-group" role="group" aria-label="Basic radio toggle button group">
                                                <input type="radio" className="btn-check" name="btnradio" id="btnradio1" />
                                                <label className="btn btn-outline-secondary btn-sm mb-0" htmlFor="btnradio1"><FaThumbsUp className="me-1" /> Yes</label>
                                                <input type="radio" className="btn-check" name="btnradio" id="btnradio2" />
                                                <label className="btn btn-outline-secondary btn-sm mb-0" htmlFor="btnradio2"> No <FaThumbsDown className="ms-1" /></label>
                                            </div>
                                        </div>
                                    </div>

                                </div>

                                <div className="card shadow-sm w-100">
                                    <div className="card-header p-4">
                                        <h4>Comments (4)</h4>
                                    </div>

                                    <div className="card-body">
                                        <div className="blogcommentsBox">
                                            <ul>
                                                <li>
                                                    <div className="singleComments">
                                                        <div className="blogavatar">
                                                            <Image src='/img/team/team-01.jpeg' width={80} height={80} className="img-fluid circle" alt="" />
                                                        </div>

                                                        <div className="blogCaps">
                                                            <div className="d-flex align-items-start justify-content-between gap-3 mb-3">
                                                                <div className="commentBy">
                                                                    <h6 className="mb-1 lh-base">Mitchel Musk</h6>
                                                                    <span>Aug 15 2024</span>
                                                                </div>
                                                                <div className="replyLink">
                                                                    <Link href="#" className="btn btn-sm btn-light rounded-pill" data-bs-toggle="modal" data-bs-target="#commentModal"><BsReply className="me-2" />Reply</Link>
                                                                </div>
                                                            </div>
                                                            <div className="commentsDes">
                                                                   <p>That’s not too bad—every bar has its off nights. But what if the music doesn’t match the crowd, or the drink menu misses the mark? The vibe has to fit just right, or it throws the whole experience off.</p>
                                                            </div>
                                                        </div>
                                                    </div>

                                                    <ul>

                                                        <li>
                                                            <div className="singleComments">
                                                                <div className="blogavatar">
                                                                    <Image src='/img/team/team-02.jpeg' width={80} height={80} className="img-fluid circle" alt="" />
                                                                </div>

                                                                <div className="blogCaps">
                                                                    <div className="d-flex align-items-start justify-content-between gap-3 mb-3">
                                                                        <div className="commentBy">
                                                                            <h6 className="mb-1 lh-base">Renuka Muksr</h6>
                                                                            <span>Sep 16 2024</span>
                                                                        </div>
                                                                        <div className="replyLink">
                                                                            <Link href="#" className="btn btn-sm btn-light rounded-pill" data-bs-toggle="modal" data-bs-target="#commentModal"><BsReply className="me-2" />Reply</Link>
                                                                        </div>
                                                                    </div>
                                                                    <div className="commentsDes">
                                                                            <p>That’s not too bad—every bar has its off nights. But what if the music doesn’t match the crowd, or the drink menu misses the mark? The vibe has to fit just right, or it throws the whole experience off.</p>
                                                                    </div>
                                                                </div>
                                                            </div>

                                                            <ul>
                                                                <li>
                                                                    <div className="singleComments">
                                                                        <div className="blogavatar">
                                                                            <Image src='/img/team/team-03.jpeg' width={80} height={80} className="img-fluid circle" alt="" />
                                                                        </div>

                                                                        <div className="blogCaps">
                                                                            <div className="d-flex align-items-start justify-content-between gap-3 mb-3">
                                                                                <div className="commentBy">
                                                                                    <h6 className="mb-1 lh-base">Warner Devid</h6>
                                                                                    <span>Sep 17 2024</span>
                                                                                </div>
                                                                                <div className="replyLink">
                                                                                    <Link href="#" className="btn btn-sm btn-light rounded-pill" data-bs-toggle="modal" data-bs-target="#commentModal"><BsReply className="me-2" />Reply</Link>
                                                                                </div>
                                                                            </div>
                                                                            <div className="commentsDes">
                                                                                    <p>That’s not too bad—every bar has its off nights. But what if the music doesn’t match the crowd, or the drink menu misses the mark? The vibe has to fit just right, or it throws the whole experience off.</p>
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                </li>
                                                            </ul>
                                                        </li>
                                                    </ul>
                                                </li>

                                                <li>
                                                    <div className="singleComments">
                                                        <div className="blogavatar">
                                                            <Image src='/img/team/team-03.jpeg' width={80} height={80} className="img-fluid circle" alt="" />
                                                        </div>

                                                        <div className="blogCaps">
                                                            <div className="d-flex align-items-start justify-content-between gap-3 mb-3">
                                                                <div className="commentBy">
                                                                    <h6 className="mb-1 lh-base">Mitchel Musk</h6>
                                                                    <span>Aug 15 2024</span>
                                                                </div>
                                                                <div className="replyLink">
                                                                    <Link href="#" className="btn btn-sm btn-light rounded-pill" data-bs-toggle="modal" data-bs-target="#commentModal"><BsReply className="me-2" />Reply</Link>
                                                                </div>
                                                            </div>
                                                            <div className="commentsDes">
                                                                <p>That’s not too bad—every bar has its off nights. But what if the music doesn’t match the crowd, or the drink menu misses the mark? The vibe has to fit just right, or it throws the whole experience off.</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </li>

                                            </ul>
                                        </div>
                                    </div>

                                </div>

                                <div className="card shadow-sm p-4 w-100">
                                    <div className="commentsBox">
                                        <div className="row align-items-start">

                                            <div className="col-xl-12 col-lg-12 col-md-12">
                                                <h4 className="fw-semibold">Drop Comments</h4>
                                            </div>

                                            <div className="col-xl-6 col-lg-6 col-md-6">
                                                <div className="form-group form-border">
                                                    <label>Name:</label>
                                                    <input type="text" className="form-control gray border-0" />
                                                </div>
                                            </div>

                                            <div className="col-xl-6 col-lg-6 col-md-6">
                                                <div className="form-group form-border">
                                                    <label>Email:</label>
                                                    <input type="text" className="form-control gray border-0" />
                                                </div>
                                            </div>

                                            <div className="col-xl-12 col-lg-12 col-md-12">
                                                <div className="form-group form-border">
                                                    <label>Comments:</label>
                                                    <textarea className="form-control gray border-0"></textarea>
                                                </div>
                                            </div>

                                            <div className="col-xl-12 col-lg-12 col-md-12">
                                                <button type="button" className="btn btn-light-primary rounded-pill fw-medium px-5">Submit Comment</button>
                                            </div>

                                        </div>
                                    </div>
                                </div>

                            </div>

                        </div>

                        <div className="col-xl-4 col-lg-4 col-md-4 col-sm-12">
                            <BlogSidebar />
                        </div>

                    </div>
                </div>
            </section>

            <FooterTop />
            <Footer />
            <BackToTop />
        </div>
    )

}