export class MetaDataDetails {
    public static readonly siteName = "Chug Cart";
    public static readonly BASE_URL = process.env.NEXT_PUBLIC_SITE_URL;
    
    // Default OG image
    public static readonly defaultOgImage = `${MetaDataDetails.BASE_URL}img/brandlogo-chugcart.png`;

    public static readonly homePage = {
        Page: "Home Page",
        metaTitle: "Chug Cart | Discover & Shop Local Businesses, Events & More",
        metaDescription: "Chug Cart is your one-stop platform to explore local businesses, discover exciting events, shop products, and unlock deals. Browse restaurants, shops, and services all in one place.",
        metaKeywords: "Chug Cart, local business directory, shopping, restaurants, events, online marketplace",
        url: MetaDataDetails.BASE_URL,
        ogImage: MetaDataDetails.defaultOgImage
    };

    public static readonly contactPage = {
        Page: "Contact Us Page",
        metaTitle: "Contact Us | Chug Cart Support",
        metaDescription: "Get in touch with Chug Cart for support, partnership inquiries, or general questions. Reach us by email or phone for quick assistance.",
        metaKeywords: "Contact Chug Cart, Chug Cart support, customer service",
        url: MetaDataDetails.BASE_URL + "contact-us",
        ogImage: MetaDataDetails.defaultOgImage
    };

    public static readonly RegisterPage = {
        Page: "Register Page",
        metaTitle: "Register | Join Chug Cart",
        metaDescription: "Register with Chug Cart to list your business, promote your events, and reach new customers. Start growing with Chug Cart today!",
        metaKeywords: "Chug Cart register, business registration, vendor registration, join Chug Cart",
        url: MetaDataDetails.BASE_URL + "new-business-register",
        ogImage: MetaDataDetails.defaultOgImage
    };

    public static readonly BlogPage = {
        Page: "Blog Page",
        metaTitle: "Chug Cart Blog | Tips, News & Updates",
        metaDescription: "Read the Chug Cart blog for insights on business growth, shopping trends, event highlights, and marketplace updates.",
        metaKeywords: "Chug Cart blog, marketplace news, shopping tips, events updates",
        url: MetaDataDetails.BASE_URL + "blog",
        ogImage: MetaDataDetails.defaultOgImage
    };

    public static readonly aboutPage = {
        Page: "About Page",
        metaTitle: "About Chug Cart | Your Local Shopping & Events Hub",
        metaDescription: "Learn more about Chug Cart, the platform connecting customers with businesses, events, and shopping opportunities. Our mission is to simplify local discovery and shopping.",
        metaKeywords: "About Chug Cart, local shopping platform, business listing, events directory",
        url: MetaDataDetails.BASE_URL + "about-us",
        ogImage: MetaDataDetails.defaultOgImage
    };

    public static readonly advanceSearchPage = {
        Page: "Explore Page",
        metaTitle: "Explore Listings & Events | Chug Cart",
        metaDescription: "Search and filter local businesses, events, and shopping deals with Chug Cart’s advanced search. Find exactly what you’re looking for in your city.",
        metaKeywords: "Chug Cart search, local businesses, events search, shop listings",
        url: MetaDataDetails.BASE_URL + "components/advance-search",
        ogImage: MetaDataDetails.defaultOgImage
    };

    public static readonly registerPage = {
        Page: "Register",
        metaTitle: "List Your Business on Chug Cart | Free Registration",
        metaDescription: "Promote your business or event by listing it on Chug Cart. Reach new customers and expand your visibility online.",
        metaKeywords: "list my business, register business Chug Cart, promote events, online visibility",
        url: MetaDataDetails.BASE_URL + "register",
        ogImage: MetaDataDetails.defaultOgImage
    };

    public static readonly newsPage = {
        Page: "News",
        metaTitle: "Latest News & Marketplace Updates | Chug Cart",
        metaDescription: "Stay updated with the latest Chug Cart announcements, marketplace updates, and trending business news.",
        metaKeywords: "Chug Cart news, marketplace updates, business announcements",
        url: MetaDataDetails.BASE_URL + "latest-news",
        ogImage: MetaDataDetails.defaultOgImage
    };

    public static readonly activitiesPage = {
        Page: "Activities",
        metaTitle: "Discover Local Activities & Events | Chug Cart",
        metaDescription: "Explore trending activities, events, and local happenings near you with Chug Cart. Find what’s happening in your area today.",
        metaKeywords: "Chug Cart activities, local events, things to do near me",
        url: MetaDataDetails.BASE_URL + "latest-activities",
        ogImage: MetaDataDetails.defaultOgImage
    };

    public static readonly counsellingPage = {
        Page: "Counselling Page",
        metaTitle: "Business & Marketing Counselling | Chug Cart",
        metaDescription: "Get expert guidance on promoting your business online with Chug Cart. Learn strategies for growth, visibility, and customer engagement.",
        metaKeywords: "business counselling, marketing guidance, Chug Cart support",
        url: MetaDataDetails.BASE_URL + "business-counselling",
        ogImage: MetaDataDetails.defaultOgImage
    };

    public static readonly partnershipPage = {
        Page: "Partnership Page",
        metaTitle: "Partner With Chug Cart | Grow Your Business",
        metaDescription: "Partner with Chug Cart to showcase your business, expand your reach, and connect with customers looking for products, services, and events.",
        metaKeywords: "Chug Cart partnership, business growth, vendor promotion, online business visibility",
        url: MetaDataDetails.BASE_URL + "partnership",
        ogImage: MetaDataDetails.defaultOgImage
    };
}
