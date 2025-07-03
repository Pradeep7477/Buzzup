'use client'
import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { BsTicketPerforated } from 'react-icons/bs'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules'
import 'swiper/css'

interface EventData {
  image: string
  status: 'Live' | 'Upcoming' | 'Sold Out'
  title: string
  entry: string
  tag: string
  featured: boolean
}

const data: EventData[] = [
  {
    image: '/img/event-highlight-1.jpg',
    status: 'Live',
    title: 'Neon Vibe Party',
    entry: '$20 Entry',
    tag: 'Music Night',
    featured: true
  },
  {
    image: '/img/event-highlight-2.jpg',
    status: 'Upcoming',
    title: 'Retro DJ Bash',
    entry: '$35 Ticket',
    tag: 'DJ & Dance',
    featured: false
  },
  {
    image: '/img/event-highlight-3.jpg',
    status: 'Sold Out',
    title: 'Glowwave Festival',
    entry: '$50 Pass',
    tag: 'Festival',
    featured: false
  },
  {
    image: '/img/event-highlight-4.jpg',
    status: 'Live',
    title: 'Sunset Lounge Beats',
    entry: '$25 Cover',
    tag: 'Sunset Chill',
    featured: true
  },
  {
    image: '/img/event-highlight-5.jpg',
    status: 'Upcoming',
    title: 'Midnight Masquerade',
    entry: '$40 Entry',
    tag: 'Dress Code',
    featured: true
  },
  {
    image: '/img/event-highlight-6.jpg',
    status: 'Live',
    title: 'Bassline Underground',
    entry: '$30 Night',
    tag: 'Rave',
    featured: false
  }
]

export default function EventHighlights() {
  return (
    <div className="listingSingleblock mb-4" id="event-highlights">
      <div className="SingleblockHeader">
        <Link
          data-bs-toggle="collapse"
          data-parent="#highlights"
          data-bs-target="#highlights"
          aria-controls="highlights"
          href="#"
          aria-expanded="false"
          className="collapsed"
        >
          <h4 className="listingcollapseTitle">Browse Event Highlights</h4>
        </Link>
      </div>

      <div id="highlights" className="panel-collapse collapse show">
        <div className="card-body p-4 pt-2">
          <Swiper
            slidesPerView={3}
            spaceBetween={15}
            modules={[Autoplay, Pagination]}
            pagination={true}
            loop={true}
            autoplay={{ delay: 2500, disableOnInteraction: false }}
            breakpoints={{
              320: { slidesPerView: 1 },
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
              1440: { slidesPerView: 3 }
            }}
          >
            {data.map((item, index) => (
              <SwiperSlide className="singleItem" key={index}>
                <div className="catalogCard">
                  <div className="catalogThumb position-relative">
                    <div className="position-absolute top-0 start-0 mt-3 ms-3">
                      <span
                        className={`badge badge-xs text-uppercase ${item.status === 'Live'
                            ? 'bg-success'
                            : item.status === 'Upcoming'
                              ? 'bg-info'
                              : 'bg-dark'
                          }`}
                      >
                        {item.status}
                      </span>
                    </div>
                    <Link href="#">
                      <figure>
                        <Image
                          src={item.image}
                          width={0}
                          height={0}
                          sizes="100vw"
                          style={{ width: '100%', height: '100%' }}
                          className="img-fluid rounded-2"
                          alt="Event Highlight"
                        />
                      </figure>
                    </Link>
                  </div>

                  <div className="catalogCaps">
                    <div className="d-flex align-items-start justify-content-between gap-2">
                      <div className="catalogProducttitle">
                        <h6 className="lh-base m-0">{item.title}</h6>
                        <p className="text-md d-flex align-items-center gap-2 m-0">
                          <span>{item.entry}</span>
                          {item.featured && (
                            <span className="text-success">{item.tag}</span>
                          )}
                        </p>
                      </div>
                      <div className="addCart">
                        <Link
                          href="#"
                          className="text-muted-2 square--40 circle bg-light"
                          data-bs-toggle="tooltip"
                          data-bs-title="Book Now"
                        >
                          <BsTicketPerforated />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </div>
  )
}
