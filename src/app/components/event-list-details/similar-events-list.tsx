'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules'
import 'swiper/css'
import {
  BsGeoAlt,
  BsCalendarEvent,
  BsClock,
  BsSuitHeart
} from 'react-icons/bs'
import { getSimilarEventByCategoryId } from '@/app/services/endUser-services' // adjust this import path

interface Props {
  categoryId: string
}

interface EventData {
  id: string
  media: string
  mediaType: 'image' | 'video'
  organizer: string
  title: string
  description: string
  date: string
  time: string
  location: string
  category: string
  isFeatured: boolean
  status: 'upcoming' | 'ongoing' | 'completed'
}

export default function EventList({ categoryId }: Props) {
  const [eventData, setEventData] = useState<EventData[]>([])

  useEffect(() => {
    if (categoryId) {
      getSimilarEventByCategoryId(categoryId).then((data) => {
        setEventData(data || [])
      })
    }
  }, [categoryId])

  if (eventData.length === 0) return null

  return (
    <div className="listingSingleblock">
      <div className="SingleblockHeader">
        <Link
          data-bs-toggle="collapse"
          data-parent="#similar"
          data-bs-target="#events"
          aria-controls="events"
          href="#"
          aria-expanded="false"
          className="collapsed"
        >
          <h4 className="listingcollapseTitle">Similar Events</h4>
        </Link>
      </div>

      <div id="events" className="panel-collapse collapse show">
        <div className="card-body p-4 pt-2">
          <Swiper
            slidesPerView={2}
            spaceBetween={15}
            modules={[Autoplay, Pagination]}
            pagination={{ clickable: true }}
            loop={true}
            autoplay={{ delay: 2500, disableOnInteraction: false }}
            breakpoints={{
              320: { slidesPerView: 1 },
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 2 },
              1440: { slidesPerView: 2 }
            }}
          >
            {eventData.map((event, index) => {
              return (
                <SwiperSlide key={event.id} className="singleItem">
                  <div className="listingitem-container">
                    <div className="singlelisting-item bg-light border-0 position-relative">
                      {/* Bookmark */}
                      <div className="position-absolute end-0 top-0 me-3 mt-3 z-2">
                        <Link href="#" className="bookmarkList" title="Save Event">
                          <BsSuitHeart />
                        </Link>
                      </div>

                      {/* Media */}
                      <div className="event-media overflow-hidden" style={{ height: '220px' }}>
                        {event.mediaType === 'image' ? (
                          <Image
                            src={event.media}
                            alt="Event Media"
                            width={500}
                            height={300}
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                          />
                        ) : (
                          <video
                            src={event.media}
                            autoPlay
                            muted
                            loop
                            playsInline
                            controls
                            disablePictureInPicture
                            controlsList="nodownload nofullscreen noremoteplayback"
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                          />
                        )}
                      </div>

                      {/* Info */}
                      <div className="p-3">
                        <h5 className="mb-1 fw-semibold">
                          <Link href="#">{event.title}</Link>
                          {event.isFeatured && (
                            <span className="badge bg-warning ms-2">Featured</span>
                          )}
                        </h5>
                        {/* <p className="text-muted mb-2">{event.description}</p> */}

                        <div className="d-flex align-items-center gap-2 text-muted text-sm mb-1">
                          <BsGeoAlt />
                          <span>{event.location}</span>
                        </div>
                        <div className="d-flex align-items-center gap-2 text-muted text-sm mb-1">
                          <BsCalendarEvent />
                          <span>{new Date(event.date).toLocaleDateString()}</span>
                        </div>
                        <div className="d-flex align-items-center gap-2 text-muted text-sm">
                          <BsClock />
                          <span>{event.time}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              )
            })}
          </Swiper>
        </div>
      </div>
    </div>
  )
}
