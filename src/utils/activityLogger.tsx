// utils/activityLogger.ts

// Define the shape of our activity JSON
export interface ActivityPayload {
    sessionId: string;
    userId: string;
    route: string;
    activityType: string;
    ip?: string; // server will fill this
    userAgent?: string; // server will fill this
    activityDetails?: {
        page?: string;
        button?: string;
    };
}

// Function to send activity data to API
export async function logActivity(data: Partial<ActivityPayload>) {
    // send data to our Next.js API
    await fetch("/api/log-activity", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
    });
}

// Helper to create a unique session id
export function generateSessionId() {
    return Math.random().toString(36).substring(2) + Date.now().toString(36);
}
