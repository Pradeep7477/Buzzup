'use client' // if using Next.js 13+ app directory

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { BsCheckCircle, BsHeart, BsStar } from 'react-icons/bs'

import { GetRecentCreateUserList } from '@/app/services/business-services'
import formatSlug from '@/lib/format-slug'

interface RecentUser {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    profileImageUrl?: string;
    roleName: string;
    createdOn: string;
}


export default function RecentUser() {
    const [users, setUsers] = useState<RecentUser[]>([]);

    useEffect(() => {debugger
        const fetchData = async () => {
            try {
                const data = await GetRecentCreateUserList();
                setUsers(data?.data || []);
            } catch (error) {
                console.error("Failed to fetch recent users", error);
            }
        };
        fetchData();
    }, []);



    return (
        <div className="card-body p-0">
            <ul className="dashboardListgroup">
                {users.map((user) => (
                    <li key={user.id}>
                        <span className="icons bg-light-success text-success m-2">
                            <BsCheckCircle />
                        </span>
                        <div className="listCaps">
                            <strong>{user.firstName} {user.lastName}</strong>
                            ({user.roleName}) just joined on{" "}
                            {new Date(user.createdOn).toLocaleDateString()}.
                        </div>
                    </li>
                ))}
            </ul>
        </div>

    )
}
