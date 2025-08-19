import React from "react";
import Link from "next/link";
import Image from "next/image";
import { blogData } from "../data/data";
import { BsCalendar2, BsEyeFill } from "react-icons/bs";

interface BlogData {
    id: number;
    image: string;
    title: string;
    desc: string;
    date: string;
    views: string;
}

export default function BlogOne() {
    return (
        <div>
            <div className="row">
                {blogData.slice(0, 3).map((item: BlogData, index: number) => (
                    <div className="col-xl-4 col-lg-4 col-md-6 col-sm-12" key={index}>
                        <div className="card h-100 shadow-sm border-0 rounded-4 d-flex flex-column">
                            <div className="ratio ratio-16x9">
                                <Link href={`/blog-detail/${item.id}`} className="d-block">
                                   <Image className="card-img-top hover-fade-out" src={item.image} width={0} height={0} sizes='100vw' style={{width:'100%', height:'100%'}} alt="blog image"/>
                                </Link>
                            </div>

                            <div className="card-body d-flex flex-column">
                                <Link href={`/blog-detail/${item.id}`}>
                                    <h4 className="fw-semibold fs-5 mb-3 text-dark">
                                        {item.title}
                                    </h4>
                                </Link>
                                <p className="text-muted flex-grow-1 text-truncate" style={{ WebkitLineClamp: 3, WebkitBoxOrient: "vertical", display: "-webkit-box", overflow: "hidden" }}>
                                    {item.desc}
                                </p>

                                <div className="d-flex align-items-center justify-content-start mt-4">
                                    <Link href={`/blog-detail/${item.id}`} className="badge badge-primary rounded-pill">Continue Reading →</Link>
                                </div>
                            </div>
                            <div className="card-footer bg-white d-flex justify-content-between align-items-center py-3 border-top">
                                <span className="text-dark d-flex align-items-center">
                                    <BsCalendar2 className="me-2 text-primary" /> {item.date}
                                </span>
                                <span className="text-muted d-flex align-items-center">
                                    <BsEyeFill className="me-2" /> {item.views}
                                </span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
