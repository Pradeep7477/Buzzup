// app/providers.tsx
"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { generateSessionId } from "@/utils/activityLogger";
import { CreateUserActivityLog } from "./services/endUser-services";

export function Providers({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const [sessionId, setSessionId] = useState("");

    // create or restore sessionId
    useEffect(() => {
        let stored = localStorage.getItem("sessionId");
        if (!stored) {
            stored = generateSessionId();
            localStorage.setItem("sessionId", stored);
        }
        setSessionId(stored);
    }, []);


    // log page views
    useEffect(() => {
        if (pathname && sessionId) {
            logActivity({
                activityType: "page_view",
                route: pathname,
            });
        }
    }, [pathname, sessionId]);

    return <>{children}</>;
}

// updated logActivity with API call
function logActivity(activity: { activityType: string; route: string }) {
    const payload = {
        sessionId: localStorage.getItem("sessionId") || "guest-session",
        userId: null,
        ...activity,
        activityDetails: { page: activity.route },
    };

    CreateUserActivityLog(payload)
        .then(() =>
            console.log("Activity logged:", payload))
        .catch((err: any) => console.error("Failed to log activity", err));
}
