'use client' // if using Next.js 13+ app directory

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { BsCheckCircle, BsHeart, BsStar } from 'react-icons/bs'

import { GetReviewListCurntUserBusiness } from '@/app/services/business-services' 
import formatSlug from '@/lib/format-slug'

interface Review {
    id: string;
    businessId: string;
    userId: string;
    userName: string;
    description: string;
    rating: number;
    businessName: string;
}

export default function RecentActivity() {
    const [reviews, setReviews] = useState<Review[]>([])
    // const businessId = '68820614b83b9a5dc1c4ee67' // Replace with dynamic ID as needed

    useEffect(() => {
        const fetchData = async () => {
            try {
                const data = await GetReviewListCurntUserBusiness()
                setReviews(data?.data || [])
            } catch (error) {
                console.error('Failed to fetch reviews', error)
            }
        }

        fetchData()
    }, [])

    const getRatingClass = (rating: number) => {
        if (rating >= 4) return 'ratting high'
        if (rating >= 3) return 'ratting mid'
        return 'ratting low'
    }

     const getUrl = (name: string) => {
            // console.log("slug", formatSlug(name))
            return '/business-listing-details/' + formatSlug(name);
        };

    return (
        <div className="card-body p-0">
            <ul className="dashboardListgroup">
                {reviews.map((review) => (
                    <li key={review.id}>
                        <span className="icons bg-light-warning text-warning m-2">
                            <BsStar />
                        </span>
                        <div className="listCaps">
                            {review.userName} left a review
                            <span className={getRatingClass(review.rating)}> {review.rating}</span>
                            on{" "}
                            <Link href={getUrl(review.businessName)}>
                                {review.businessName}
                            </Link>
                        </div>

                    </li>
                ))}

                {/* Optionally include static or other activities like bookmarks */}
                {/* <li>
                    <span className="icons bg-light-danger text-danger"><BsHeart /></span>
                    <div className="listCaps">
                        Someone bookmarked your <Link href="/single-listing-01">Pepsco Cafe</Link> Listing
                    </div>
                </li>
                <li>
                    <span className="icons bg-light-success text-success"><BsCheckCircle /></span>
                    <div className="listCaps">
                        Your listing <Link href="/single-listing-01">Craft Casino</Link> has been approved!
                    </div>
                </li> */}
            </ul>
        </div>
    )
}
