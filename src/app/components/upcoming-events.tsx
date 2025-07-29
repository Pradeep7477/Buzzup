// 'use client'
// import React from 'react'
// import Link from 'next/link'
// import Image from 'next/image'
// import { upComingEventsData } from '../data/home-data'
// import { BsCalendar2, BsCashStack, BsClock, BsEyeFill, BsGeoAlt, BsTag } from 'react-icons/bs'
// import { IconType } from 'react-icons'

// interface upComingEventsData {
//     type: string
//     image: string
//     date: string
//     month: string
//     tag: string
//     tagIcon: IconType
//     iconStyle: string
//     title: string
//     time: string
//     day?: string
//     description?: string
//     location?: string
//     ticketsLeft?: number
//     ticketsLabel?: string
//     price?: string
//     actionText?: string
// }

// export default function EventOne() {
//     return (
//         <div className="row align-items-center justify-content-center g-4">
//             {upComingEventsData.map((item: upComingEventsData, index: number) => {
//                 const Icon = item.tagIcon
//                 return (
//                     <div className="col-xl-4 col-lg-4 col-md-6" key={index}>
//                         <div className="eventCard">
//                             <Link href="/eventsdetails-page" className="d-block ht-auto">
//                                 <div className="eventThumbs position-relative">
//                                     <div className="eventcats position-absolute top-0 end-0 mt-3 me-3">
//                                         <div className="rounded bg-dark text-center py-2 px-4">
//                                             <h4 className="text-light m-0">{item.date}</h4>
//                                             <h6 className="text-light text-md opacity-75 m-0">{item.month}</h6>
//                                         </div>
//                                     </div>
//                                     <figure className="m-0" style={{ aspectRatio: '16/9', overflow: 'hidden' }}>
//                                         {item.type === 'video' ? (
//                                             <video
//                                                 src={item.image}
//                                                 className="w-100 h-100 rounded-top"
//                                                 autoPlay
//                                                 muted
//                                                 loop
//                                                 playsInline
//                                                 disablePictureInPicture
//                                                 controlsList="nodownload nofullscreen noremoteplayback"
//                                                 style={{ objectFit: 'cover' }}
//                                             />
//                                         ) : (
//                                             <Image
//                                                 src={item.image}
//                                                 width={1280}
//                                                 height={720}
//                                                 sizes="100vw"
//                                                 className="w-100 h-100 rounded-top object-cover"
//                                                 style={{ objectFit: 'cover' }}
//                                                 alt="Event Image"
//                                             />
//                                         )}
//                                     </figure>

//                                     <div className="eventcats position-absolute bottom-0 start-0 mb-3 ms-3">
//                                         <span className={`d-flex align-items-center ${item.iconStyle}`}>
//                                             <Icon className="me-1" /> {item.tag}
//                                         </span>
//                                     </div>
//                                 </div>

//                                 <div className="eventCaptions p-3 bg-light rounded-bottom border-top shadow-sm">
//                                     <h6 className="fw-bold text-dark mb-1 fs-6">{item.title}</h6>

//                                     {item.description && (
//                                         <p className="text-muted small mb-2">{item.description}</p>
//                                     )}

//                                     <p className="text-muted d-flex align-items-center mb-1 small">
//                                         <BsClock className="text-danger me-2" />
//                                         <span>
//                                             {item.day && item.date && item.month
//                                                 ? `${item.day}, ${item.date} ${item.month} at ${item.time}`
//                                                 : item.time}
//                                         </span>
//                                     </p>

//                                     {item.location && (
//                                         <p className="text-muted d-flex align-items-center mb-1 small">
//                                             <BsGeoAlt className="me-2 text-danger" />
//                                             <span>{item.location}</span>
//                                         </p>
//                                     )}

//                                     {item.ticketsLabel && (
//                                         <p className="text-muted d-flex align-items-center mb-1 small">
//                                             🎟️ <span className="ms-2">{item.ticketsLabel}</span>
//                                         </p>
//                                     )}
//                                     <div className="card-footer d-flex justify-content-between align-items-center py-3">
//                                         <div className="text-primary fw-medium text-xl d-flex align-items-center"><BsCashStack className="me-2" />{item.price}</div>
//                                         <div className="text-muted text-md d-flex align-items-center"><button className="btn btn-sm btn-primary mt-2 w-100">
//                                             {item.actionText}
//                                         </button></div>
//                                     </div>
//                                 </div>
//                             </Link>
//                         </div>
//                     </div>
//                 )
//             })}
//         </div>
//     )
// }

'use client'
import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { BsCalendar2, BsCashStack, BsClock, BsEyeFill, BsGeoAlt, BsTag } from 'react-icons/bs'
import { IconType } from 'react-icons'

interface Event {
  id: string;
  title: string;
  description: string;
  media: string;
  mediaType: string;
  date: string;
  time: string;
  location: string;
  getTicketLists: {
    price: string;
  }[];
}

interface EventCard {
  id: string;
  type: string;
  image: string;
  date: string;
  month: string;
  tag: string;
  tagIcon: IconType;
  iconStyle: string;
  title: string;
  time: string;
  day?: string;
  description?: string;
  location?: string;
  ticketsLabel?: string;
  price?: string;
  actionText?: string;
}

interface EventOneProps {
  events: Event[];
}

export default function EventOne({ events }: EventOneProps) {
  // Function to format date information
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return {
      day: date.getDate().toString(),
      month: date.toLocaleString('default', { month: 'short' }),
      weekday: date.toLocaleString('default', { weekday: 'long' })
    };
  };

  // Calculate minimum ticket price
  const getMinPrice = (tickets: { price: string }[]) => {
    if (!tickets || tickets.length === 0) return 'Free';
    const prices = tickets.map(t => parseInt(t.price)).filter(p => !isNaN(p));
    if (prices.length === 0) return 'Free';
    const minPrice = Math.min(...prices);
    return `₹${minPrice} onwards`;
  };

  // Transform API data to component format
  const transformEvents = (): EventCard[] => {
    return events.map(event => {
      const { day, month, weekday } = formatDate(event.date);
      
      return {
        id: event.id,
        type: event.mediaType || 'image',
        image: event.media,
        date: day,
        month: month,
        tag: 'Featured',
        tagIcon: BsTag,
        iconStyle: 'text-primary',
        title: event.title,
        time: event.time,
        day: weekday,
        description: event.description,
        location: event.location,
        ticketsLabel: 'Tickets Available',
        price: getMinPrice(event.getTicketLists || []),
        actionText: 'Buy Tickets'
      };
    });
  };

  const eventCards = transformEvents();

  return (
    <div className="row align-items-center justify-content-center g-4">
      {eventCards.map((item: EventCard) => {
        const Icon = item.tagIcon;
        return (
          <div className="col-xl-4 col-lg-4 col-md-6" key={item.id}>
            <div className="eventCard">
              <Link href={`/eventsdetails-page?id=${item.id}`} className="d-block ht-auto">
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
                    <span className={`d-flex align-items-center ${item.iconStyle}`}>
                      <Icon className="me-1" /> {item.tag}
                    </span>
                  </div>
                </div>

                <div className="eventCaptions p-3 bg-light rounded-bottom border-top shadow-sm">
                  <h6 className="fw-bold text-dark mb-1 fs-6">{item.title}</h6>

                  {/* {item.description && (
                    <p className="text-muted small mb-2">{item.description}</p>
                  )} */}

                  <p className="text-muted d-flex align-items-center mb-1 small">
                    <BsClock className="text-danger me-2" />
                    <span>
                      {item.day && item.date && item.month
                        ? `${item.day}, ${item.date} ${item.month} at ${item.time}`
                        : item.time}
                    </span>
                  </p>

                  {item.location && (
                    <p className="text-muted d-flex align-items-center mb-1 small">
                      <BsGeoAlt className="me-2 text-danger" />
                      <span>{item.location}</span>
                    </p>
                  )}

                  {item.ticketsLabel && (
                    <p className="text-muted d-flex align-items-center mb-1 small">
                      🎟️ <span className="ms-2">{item.ticketsLabel}</span>
                    </p>
                  )}
                  <div className="card-footer d-flex justify-content-between align-items-center py-3">
                    <div className="text-primary fw-medium text-xl d-flex align-items-center">
                      <BsCashStack className="me-2" />{item.price}
                    </div>
                    <div className="text-muted text-md d-flex align-items-center">
                      <button className="btn btn-sm btn-primary mt-2 w-100">
                        {item.actionText}
                      </button>
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          </div>
        )
      })}
    </div>
  )
}