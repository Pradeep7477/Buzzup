import React from 'react'
import Link from 'next/link'
import Image from 'next/image'

interface EventTicket {
  image: string
  title: string
  tag: string
  price: string
}

export default function EventPricings() {
  const ticketData: EventTicket[] = [
    {
      image: '/img/general-admission-1.jpg',
      title: 'General Admission',
      tag: 'Standing Access',
      price: '₹2500'
    },
    {
      image: '/img/vip-pass.jpg',
      title: 'VIP Pass',
      tag: 'Lounge Access + Drink',
      price: '₹4500'
    },
    {
      image: '/img/couple-entry.jpg',
      title: 'Couple Entry',
      tag: 'For 2 Persons',
      price: '₹3000'
    },
    {
      image: '/img/backstage-entry-1.jpg',
      title: 'Backstage Entry',
      tag: 'Meet the DJ',
      price: '₹2000'
    },
    {
      image: '/img/premium-lounge.jpg',
      title: 'Premium Lounge',
      tag: 'Bottle Service',
      price: '₹5500'
    },
    {
      image: '/img/student-entry-ticket.jpg',
      title: 'Student Entry',
      tag: 'With Valid ID',
      price: '₹1500'
    }
  ]

  return (
    <div className="listingSingleblock mb-4" id="event-pricings">
      <div className="SingleblockHeader">
        <Link
          data-bs-toggle="collapse"
          data-parent="#event-pricing"
          data-bs-target="#event-pricing"
          aria-controls="event-pricing"
          href="#"
          aria-expanded="false"
          className="collapsed"
        >
          <h4 className="listingcollapseTitle">Event Ticket Pricing</h4>
        </Link>
      </div>

      <div id="event-pricing" className="panel-collapse collapse show">
        <div className="card-body p-4 pt-2">
          <ul className="deatil_features row align-items-start g-3 p-0">
            {ticketData.map((item: EventTicket, index: number) => (
              <li className="col-xl-4 col-lg-6 col-md-6" key={index}>
                <div className="pricingMenu d-block">
                  <div className="d-flex align-items-center justify-content-between gap-2 border br-dashed rounded-pill p-2">
                    <div className="pricingMain d-flex align-items-center justify-content-start gap-2">
                      <div className="pricingMenuthumb">
                        <figure className="m-0">
                          <div
                            className="pricingMenuthumb rounded-circle overflow-hidden"
                            style={{ width: '48px', height: '48px', position: 'relative' }}
                          >
                            <Image
                              src={item.image}
                              alt={item.title}
                              fill
                              style={{ objectFit: 'cover' }}
                              className="img-fluid"
                            />
                          </div>
                        </figure>
                      </div>

                      <div className="prcCaptions">
                        <h6 className="fw-medium mb-0">{item.title}</h6>
                        <p className="text-md m-0">{item.tag}</p>
                      </div>
                    </div>
                    <div className="pricingCharges">
                      <h6 className="text-primary m-0">{item.price}</h6>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
