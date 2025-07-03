'use client'

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';

import { BsGeoAlt, BsCalendarEvent, BsClock, BsSuitHeart } from 'react-icons/bs';
import { IconType } from 'react-icons';

interface EventData {
  id: number;
  media: string;
  mediaType: 'image' | 'video';
  organizer: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  category: string;
  categoryIcon: IconType;
  categoryStyle: string;
  isFeatured: boolean;
  status: 'upcoming' | 'ongoing' | 'completed';
}

const eventData: EventData[] = [
  {
    id: 1,
    media: '/img/4781570-hd_1920_1080_25fps.mp4',
    mediaType: 'video',
    organizer: '/img/event-organiser-2.jpg',
    title: 'DJs Night 2025',
    description: 'Join the world’s top DJs of 2025.',
    date: 'August 15, 2025',
    time: '10:00 AM',
    location: 'San Francisco, CA',
    category: 'Music',
    categoryIcon: BsCalendarEvent,
    categoryStyle: 'text-primary',
    isFeatured: true,
    status: 'upcoming'
  },
  {
    id: 2,
    media: '/img/events_img_2.jpg',
    mediaType: 'image',
    organizer: '/img/event-organiser-1.jpg',
    title: 'Summer Music Fest',
    description: 'An unforgettable night of music and vibes.',
    date: 'July 22, 2025',
    time: '7:00 PM',
    location: 'Nashville, TN',
    category: 'NightLife',
    categoryIcon: BsCalendarEvent,
    categoryStyle: 'text-danger',
    isFeatured: false,
    status: 'ongoing'
  },
];

export default function EventList() {
  return (
    <div className="listingSingleblock">
      <div className="SingleblockHeader">
      <Link
          data-bs-toggle="collapse"
          data-parent="#similar"
          data-bs-target="#similar"
          aria-controls="similar"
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
            pagination={true}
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
              const Icon = event.categoryIcon;
              return (
                <SwiperSlide key={index} className="singleItem">
                  <div className="listingitem-container">
                    <div className="singlelisting-item bg-light border-0 position-relative">
                      {/* Bookmark */}
                      <div className="position-absolute end-0 top-0 me-3 mt-3 z-2">
                        <Link href="#" className="bookmarkList" title="Save Event">
                          <BsSuitHeart />
                        </Link>
                      </div>

                      {/* Media (Image or Video) */}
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

                      {/* Event Info */}
                      <div className="p-3">
                        <h5 className="mb-1 fw-semibold">
                          <Link href="#">{event.title}</Link>
                          {event.isFeatured && <span className="badge bg-warning ms-2">Featured</span>}
                        </h5>
                        <p className="text-muted mb-2">{event.description}</p>

                        <div className="d-flex align-items-center gap-2 text-muted text-sm mb-1">
                          <BsGeoAlt />
                          <span>{event.location}</span>
                        </div>
                        <div className="d-flex align-items-center gap-2 text-muted text-sm mb-1">
                          <BsCalendarEvent />
                          <span>{event.date}</span>
                        </div>
                        <div className="d-flex align-items-center gap-2 text-muted text-sm">
                          <BsClock />
                          <span>{event.time}</span>
                        </div>

                        {/* Category & Organizer */}
                        <div className="d-flex align-items-center justify-content-between mt-3">
                          <div className="d-flex align-items-center gap-2">
                            <Icon className={event.categoryStyle} />
                            <span className="text-sm">{event.category}</span>
                          </div>
                          <Image
                            src={event.organizer}
                            alt="Organizer"
                            width={32}
                            height={32}
                            className="rounded-circle"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              );
            })}
          </Swiper>
        </div>
      </div>
    </div>
  );
}
