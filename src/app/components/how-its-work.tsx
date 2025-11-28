import React from "react";
import { BsSearch, BsStars, BsCalendarCheck } from "react-icons/bs";
import { IconType } from "react-icons";

interface WorkData {
    icon: IconType;
    title: string;
    desc: string;
}

export default function HowItsWork() {
    const workData: WorkData[] = [
        {
            icon: BsSearch,
            title: "Search",
            desc: "Find bars, pubs, liquor stores & events near you."
        },
        {
            icon: BsStars,
            title: "Pick Your Buzz",
            desc: "Check menus, offers, reviews, and upcoming events."
        },
        {
            icon: BsCalendarCheck,
            title: "Subscribe",
            desc: "Subscribe to exclusive plans and unlock premium benefits."
        }
    ];


    return (
        <div className="row align-items-stretch justify-content-center g-4">
            {workData.map((item: WorkData, index: number) => {
                let Icon = item.icon;
                return (
                    <div className="col-xl-4 col-lg-4 col-md-6" key={index}>
                        <div className="card border-0 rounded-4 shadow-sm h-100">
                            <div className="card-body p-lg-5 p-4 text-center d-flex flex-column">
                                <div className="featuresIcons">
                                    <div className="d-flex align-items-center justify-content-center mb-4">
                                        <span className="square--90 circle badge-primary"><Icon className="fs-2" /></span>
                                    </div>
                                </div>
                                <div className="featuresCaption text-center mb-3">
                                    <h5 className="fw-semibold mb-3">{item.title}</h5>
                                    <p className="fs-6 fw-light m-0">{item.desc}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
