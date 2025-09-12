export class MetaDataDetails {
    public static readonly siteName = "BuzzUpp";
    public static readonly BASE_URL = process.env.NEXT_PUBLIC_SITE_URL;
    
    // Default OG image
    public static readonly defaultOgImage = `${MetaDataDetails.BASE_URL}img/brandlogo-chugcart.png`;

    public static readonly homePage = {
        Page: "Home Page",
        metaTitle: "BuzzUpp | Discover & Shop Local Businesses, Events & More",
        metaDescription: "BuzzUpp is your one-stop platform to explore local businesses, discover exciting events, shop products, and unlock deals. Browse restaurants, shops, and services all in one place.",
        metaKeywords: "BuzzUpp, local business directory, shopping, restaurants, events, online marketplace",
        url: MetaDataDetails.BASE_URL,
        ogImage: MetaDataDetails.defaultOgImage
    };

    public static readonly contactPage = {
        Page: "Contact Us Page",
        metaTitle: "Contact Us | BuzzUpp Support",
        metaDescription: "Get in touch with BuzzUpp for support, partnership inquiries, or general questions. Reach us by email or phone for quick assistance.",
        metaKeywords: "Contact BuzzUpp, BuzzUpp support, customer service",
        url: MetaDataDetails.BASE_URL + "contact-us",
        ogImage: MetaDataDetails.defaultOgImage
    };

    public static readonly RegisterPage = {
        Page: "Register Page",
        metaTitle: "Register | Join BuzzUpp",
        metaDescription: "Register with BuzzUpp to list your business, promote your events, and reach new customers. Start growing with BuzzUpp today!",
        metaKeywords: "BuzzUpp register, business registration, vendor registration, join BuzzUpp",
        url: MetaDataDetails.BASE_URL + "new-business-register",
        ogImage: MetaDataDetails.defaultOgImage
    };

    public static readonly BlogPage = {
        Page: "Blog Page",
        metaTitle: "BuzzUpp Blog | Tips, News & Updates",
        metaDescription: "Read the BuzzUpp blog for insights on business growth, shopping trends, event highlights, and marketplace updates.",
        metaKeywords: "BuzzUpp blog, marketplace news, shopping tips, events updates",
        url: MetaDataDetails.BASE_URL + "blog",
        ogImage: MetaDataDetails.defaultOgImage
    };

    public static readonly aboutPage = {
        Page: "About Page",
        metaTitle: "About BuzzUpp | Your Local Shopping & Events Hub",
        metaDescription: "Learn more about BuzzUpp, the platform connecting customers with businesses, events, and shopping opportunities. Our mission is to simplify local discovery and shopping.",
        metaKeywords: "About BuzzUpp, local shopping platform, business listing, events directory",
        url: MetaDataDetails.BASE_URL + "about-us",
        ogImage: MetaDataDetails.defaultOgImage
    };

    public static readonly advanceSearchPage = {
        Page: "Explore Page",
        metaTitle: "Explore Listings & Events | BuzzUpp",
        metaDescription: "Search and filter local businesses, events, and shopping deals with BuzzUpp’s advanced search. Find exactly what you’re looking for in your city.",
        metaKeywords: "BuzzUpp search, local businesses, events search, shop listings",
        url: MetaDataDetails.BASE_URL + "components/advance-search",
        ogImage: MetaDataDetails.defaultOgImage
    };

    public static readonly registerPage = {
        Page: "Register",
        metaTitle: "List Your Business on BuzzUpp | Free Registration",
        metaDescription: "Promote your business or event by listing it on BuzzUpp. Reach new customers and expand your visibility online.",
        metaKeywords: "list my business, register business BuzzUpp, promote events, online visibility",
        url: MetaDataDetails.BASE_URL + "register",
        ogImage: MetaDataDetails.defaultOgImage
    };

    public static readonly newsPage = {
        Page: "News",
        metaTitle: "Latest News & Marketplace Updates | BuzzUpp",
        metaDescription: "Stay updated with the latest BuzzUpp announcements, marketplace updates, and trending business news.",
        metaKeywords: "BuzzUpp news, marketplace updates, business announcements",
        url: MetaDataDetails.BASE_URL + "latest-news",
        ogImage: MetaDataDetails.defaultOgImage
    };

    public static readonly activitiesPage = {
        Page: "Activities",
        metaTitle: "Discover Local Activities & Events | BuzzUpp",
        metaDescription: "Explore trending activities, events, and local happenings near you with BuzzUpp. Find what’s happening in your area today.",
        metaKeywords: "BuzzUpp activities, local events, things to do near me",
        url: MetaDataDetails.BASE_URL + "latest-activities",
        ogImage: MetaDataDetails.defaultOgImage
    };

    public static readonly counsellingPage = {
        Page: "Counselling Page",
        metaTitle: "Business & Marketing Counselling | BuzzUpp",
        metaDescription: "Get expert guidance on promoting your business online with BuzzUpp. Learn strategies for growth, visibility, and customer engagement.",
        metaKeywords: "business counselling, marketing guidance, BuzzUpp support",
        url: MetaDataDetails.BASE_URL + "business-counselling",
        ogImage: MetaDataDetails.defaultOgImage
    };

    public static readonly partnershipPage = {
        Page: "Partnership Page",
        metaTitle: "Partner With BuzzUpp | Grow Your Business",
        metaDescription: "Partner with BuzzUpp to showcase your business, expand your reach, and connect with customers looking for products, services, and events.",
        metaKeywords: "BuzzUpp partnership, business growth, vendor promotion, online business visibility",
        url: MetaDataDetails.BASE_URL + "partnership",
        ogImage: MetaDataDetails.defaultOgImage
    };
}
