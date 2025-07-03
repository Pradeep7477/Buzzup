import React from 'react'
import Link from 'next/link'
import Image from 'next/image'

import { upComingEventsData } from '../data/home-data'
import { BsClock } from 'react-icons/bs'
import { IconType } from 'react-icons'

interface upComingEventsData {
    type: string;
    image: string;
    date: string;
    month: string;
    tag: string;
    tagIcon: IconType;
    iconStyle: string;
    title: string;
    time: string;
}

export default function EventOne() {
    return (
        <div className="row align-items-center justify-content-center g-4">
            {upComingEventsData.map((item: upComingEventsData, index: number) => {
                let Icon = item.tagIcon
                return (
                    <div className="col-xl-4 col-lg-4 col-md-6" key={index}>
                        <div className="eventCard">
                            <Link href="/eventsdetails-page" className="d-block ht-auto">
                                <div className="eventThumbs position-relative">
                                    <div className="eventcats position-absolute top-0 end-0 mt-3 me-3">
                                        <div className="rounded bg-dark text-center py-2 px-4">
                                            <h4 className="text-light m-0">{item.date}</h4>
                                            <h6 className="text-light text-md opacity-75 m-0">{item.month}</h6>
                                        </div>
                                    </div>
                                    <figure className="m-0" style={{ aspectRatio: '16/9', overflow: 'hidden' }}>
                                        {item.type === 'video' ? (
                                            <video
                                                src={item.image}
                                                className="w-100 h-100 rounded-top"
                                                autoPlay
                                                muted
                                                loop
                                                playsInline
                                                controls
                                                disablePictureInPicture
                                                controlsList="nodownload nofullscreen noremoteplayback"
                                                style={{ objectFit: 'cover' }}
                                            />
                                        ) : (
                                            <Image
                                                src={item.image}
                                                width={1280}
                                                height={720}
                                                sizes="100vw"
                                                className="w-100 h-100 rounded-top object-cover"
                                                style={{ objectFit: 'cover' }}
                                                alt="Event Image"
                                            />
                                        )}
                                    </figure>



                                    <div className="eventcats position-absolute bottom-0 start-0 mb-3 ms-3">
                                        <span className={`d-flex align-items-center ${item.iconStyle}`}><Icon className="me-1"></Icon>{item.tag}</span>
                                    </div>
                                </div>
                                <div className="eventCaptions p-3 bg-light rounded-bottom border-top shadow-sm">
                                    <h6 className="fw-bold text-dark mb-1 fs-6">
                                        {item.title}
                                    </h6>
                                    <p className="text-muted d-flex align-items-center mb-0 small">
                                        <BsClock className="me-2 text-primary" />
                                        <span>{item.time}</span>
                                    </p>
                                </div>

                            </Link>
                        </div>
                    </div>
                )
            })}
        </div>
    )
}
