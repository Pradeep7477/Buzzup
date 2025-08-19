'use client'

import React, { useState } from 'react'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import Image from 'next/image'

const Select = dynamic(() => import('react-select'), { ssr: false })

import {
    BsBrowserChrome,
    BsCalendar,
    BsEnvelope,
    BsFacebook,
    BsInstagram,
    BsSuitHeart,
    BsTwitterX,
    BsWhatsapp,
    BsYoutube
} from 'react-icons/bs'

import { BiPhone } from 'react-icons/bi'
import { FaMinus, FaPlus } from 'react-icons/fa6'
import { IconType } from 'react-icons'

interface Personal {
    icon: IconType
    title: string
    desc: string
}

interface Social {
    icon: IconType
    style: string
}

interface TimeTable {
    day: string
    time: string
}

export default function SingleSidebarEvent() {
    const [selectedOptions, setSelectedOptions] = useState<object>([])
    const [guests, setGuests] = useState(false);
    const [adults, setAdults] = useState(1);
    const [couples, setCouples] = useState(0);
    const [children, setChildren] = useState<number>(0)

    const personal: Personal[] = [
        {
            icon: BsEnvelope,
            title: 'Organizer Email',
            desc: 'Soluzione.S@Solzit.com'
        },
        {
            icon: BiPhone,
            title: 'Contact No.',
            desc: '+91 74770 61782'
        },
        {
            icon: BsBrowserChrome,
            title: 'Event Page',
            desc: 'https://chugcartapp-dev.azurewebsites.net/'
        }
    ]

    const social: Social[] = [
        { icon: BsFacebook, style: 'color--facebook' },
        { icon: BsTwitterX, style: 'color--twitter' },
        { icon: BsInstagram, style: 'color--instagram' },
        { icon: BsYoutube, style: 'color--youtube' },
        { icon: BsWhatsapp, style: 'color--whatsapp' }
    ]

    const options = [
        { value: 'vip', label: 'VIP Access' },
        { value: 'backstage', label: 'Backstage Pass' },
        { value: 'meals', label: 'Meal Package' },
        { value: 'drinks', label: 'Unlimited Drinks' }
    ]

    const option2 = [
        { value: '1', label: '06:00 PM' },
        { value: '2', label: '07:00 PM' },
        { value: '3', label: '08:00 PM' },
        { value: '4', label: '09:00 PM' },
        { value: '5', label: '10:00 PM' }
    ]

    const timeTable: TimeTable[] = [
        { day: 'Friday', time: '6:00 PM - 1:00 AM' },
        { day: 'Saturday', time: '6:00 PM - 2:00 AM' },
        { day: 'Sunday', time: '5:00 PM - 12:00 AM' }
    ]

    const handleChange = (selected: any) => {
        setSelectedOptions(selected)
    }

    return (
        <div className="sidebarGroups d-flex flex-column gap-4">
            <div className="card">
                <div className="bg-cover card-header ht-150" style={{ backgroundImage: `url('/img/event-profile-background.jpg')` }}></div>
                <div className="card-body mt-n3 p-0">
                    <div className="avatarBox position-relative mb-4">
                        <div className="square--100 circle bg-transparents mx-auto p-2 z-2"><Image src='/img/event-organiser-2.jpg' width={0} height={0} sizes='50vw' style={{ width: '100%', height: '100%' }} className="img-fluid circle" alt="Avatar" /></div>
                        <div className="listingInfo text-center">
                            <p className="text-md text-muted mb-0">Added By</p>
                            <h6 className="mb-0">SOLUZIONE IT SERVICES</h6>
                        </div>
                    </div>
                    <div className="avatarInfo mb-2">
                        {personal.map((item: Personal, index: number) => {
                            let Icon = item.icon
                            return (
                                <div className="py-3 px-3 border-top" key={index}>
                                    <div className="infoFlexio d-flex align-items-center justify-content-start gap-2">
                                        <div className="square--40 rounded bg-light-primary"><Icon className="text-primary" /></div>
                                        <div className="infoDetails">
                                            <p className="text-muted lh-base mb-0">{item.title}</p>
                                            <p className="text-dark lh-base fw-medium fs-6 mb-0">{item.desc}</p>
                                        </div>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>
                <div className="card-footer bg-white border-top">
                    <div className="d-flex align-items-center justify-content-center gap-3">
                        {social.map((item: Social, index: number) => {
                            let Icon = item.icon
                            return (
                                <div className="flexSocial" key={index}><Link href="#" className="square--40 circle border"><Icon className={item.style} /></Link></div>
                            )
                        })}
                    </div>
                </div>
            </div>

            <div className="card overflow-visible">
                <div className="card-header py-3">
                    <div className="headerFirst">
                        <h6>
                            <BsCalendar className="me-2" /> Book Event Ticket
                        </h6>
                    </div>
                </div>

                <div className="p-xl-4 p-3">
                    <div className="contactForm position-relative">

                        {/* Event Date Input */}
                        <div className="form-group form-border mb-3">
                            <input
                                type="date"
                                className="form-control fw-medium"
                                placeholder="Select Event Date"
                                style={{ height: '48px' }}
                            />
                        </div>

                        {/* Time Slot Selection */}
                        <div className="form-group form-border mb-3">
                            <Select
                                classNamePrefix="react-select"
                                className="w-100"
                                options={option2}
                                placeholder="Select Time Slot"
                                styles={{
                                    control: (provided) => ({
                                        ...provided,
                                        height: 48,
                                        minHeight: 48,
                                    }),
                                }}
                            />
                        </div>

                        {/* Adults & Couples Selection */}
                        <div className="form-group form-border mb-3 position-relative">
                            <button
                                type="button"
                                className="form-control fw-medium d-flex justify-content-between align-items-center"
                                style={{ height: '48px' }}
                                onClick={() => setGuests(!guests)}
                            >
                                <span>
                                    {adults} Adult{adults !== 1 ? 's' : ''} / {couples} Couple{couples !== 1 ? 's' : ''}
                                </span>
                                <span className="text-muted">{guests ? <FaMinus /> : <FaPlus />}</span>
                            </button>

                            {guests && (
                                <div
                                    className="guests-input__options p-3 mt-1 border rounded bg-white shadow"
                                    style={{ position: 'absolute', top: '100%', left: 0, zIndex: 10, width: '100%' }}
                                >
                                    {/* Adults */}
                                    <div className="d-flex justify-content-between align-items-center mb-2">
                                        <span>Adults</span>
                                        <div className="d-flex align-items-center gap-2">
                                            <button
                                                type="button"
                                                className="btn btn-sm btn-outline-secondary"
                                                onClick={() => setAdults(Math.max(adults - 1, 0))}
                                            >
                                                <FaMinus />
                                            </button>
                                            <span className="fw-medium">{adults}</span>
                                            <button
                                                type="button"
                                                className="btn btn-sm btn-outline-secondary"
                                                onClick={() => setAdults(adults + 1)}
                                            >
                                                <FaPlus />
                                            </button>
                                        </div>
                                    </div>

                                    {/* Couples */}
                                    <div className="d-flex justify-content-between align-items-center">
                                        <span>Couples</span>
                                        <div className="d-flex align-items-center gap-2">
                                            <button
                                                type="button"
                                                className="btn btn-sm btn-outline-secondary"
                                                onClick={() => setCouples(Math.max(couples - 1, 0))}
                                            >
                                                <FaMinus />
                                            </button>
                                            <span className="fw-medium">{couples}</span>
                                            <button
                                                type="button"
                                                className="btn btn-sm btn-outline-secondary"
                                                onClick={() => setCouples(couples + 1)}
                                            >
                                                <FaPlus />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>



                        {/* Event Features Multi-select */}
                        <div className="form-group form-border mb-4">
                            <Select
                                isMulti
                                name="features"
                                options={options}
                                value={selectedOptions}
                                onChange={handleChange}
                                placeholder="Select Preferences"
                                classNamePrefix="react-select"
                                className="w-100"
                                styles={{
                                    control: (provided) => ({
                                        ...provided,
                                        minHeight: 48,
                                    }),
                                }}
                            />
                        </div>

                        {/* Submit Button */}
                        <div className="form-group">
                            <button
                                type="button"
                                className="btn btn-primary rounded-pill fw-medium w-100"
                            >
                                Request Ticket
                            </button>
                        </div>
                    </div>
                </div>
            </div>


            <div className="card">
                <div className="card-header py-3 d-flex justify-content-between">
                    <h6>Event Schedule</h6>
                    <span className="badge badge-xs badge-success rounded-pill">Live</span>
                </div>
                <div className="card-body p-0">
                    {timeTable.map((item, index) => (
                        <div className="py-3 px-3 border-top" key={index}>
                            <div className="d-flex justify-content-between">
                                <p className="text-dark fw-medium mb-0">{item.day}</p>
                                <p className="text-dark fw-medium mb-0">{item.time}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* <div className="card">
                <div className="card-body px-3">
                    <div className="form-group mb-1">
                        <button className="btn btn-whites border rounded-pill w-100">
                            <BsSuitHeart className="me-2" /> Bookmark Event
                        </button>
                    </div>
                    <div className="form-group text-center mb-4">
                        <p className="text-md">1.2k People Bookmarked This</p>
                    </div>
                    <div className="form-group m-0">
                        <div className="d-flex justify-content-between gap-2">
                            <button className="btn btn-md btn-whites border rounded-pill color--facebook flex-fill">
                                Facebook
                            </button>
                            <button className="btn btn-md btn-whites border rounded-pill color--twitter flex-fill">
                                Twitter
                            </button>
                            <button className="btn btn-md btn-whites border rounded-pill color--instagram flex-fill">
                                Instagram
                            </button>
                        </div>
                    </div>
                </div>
            </div> */}
        </div>
    )
}