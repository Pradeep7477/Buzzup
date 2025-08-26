export class MetaDataDetails {
 
    public static readonly siteName = "Chug Cart";
    public static readonly BASE_URL = process.env.NEXT_PUBLIC_SITE_URL
    // Define the default OG image once.
    // Place this image in your `public` folder.
    public static readonly defaultOgImage = `${MetaDataDetails.BASE_URL}img/brandlogo-chugcart.png`;
 
    public static readonly homePage = {
        Page: "Home Page",
        metaTitle: "Chug Cart",
        metaDescription: "Find the list of top boarding schools in India for the year 2025-26 with all insights related to amenities, fees structure and admission process.",
        metaKeywords: "best boarding schools in india, boarding schools in india, best boarding school in india, top boarding school in india",
        url: MetaDataDetails.BASE_URL,
        canonical: MetaDataDetails.BASE_URL,
        ogImage: MetaDataDetails.defaultOgImage
    };
    public static readonly explorePage = {
        Page: "Explore Page",
        metaTitle: "List of Best Boarding Schools in India for 2025-2026 | Updated",
        metaDescription: "List of best boarding schools in India for the 2025-2026 academic year. Explore details on fees, reviews, admission procedures, boards and curriculum, ratings, online application processes, hostel and boarding facilities, meal plans, sports amenities, infrastructure, and contact information.",
        metaKeywords: "best boarding schools in india, boarding schools in india, best boarding school in india, top boarding school in india",
        url: MetaDataDetails.BASE_URL  + 'schools/best-boarding-schools-in-india',
        canonical: MetaDataDetails.BASE_URL + 'schools/best-boarding-schools-in-india',
        ogImage: MetaDataDetails.defaultOgImage
    };
    public static readonly registerPage = {
        Page: "Register",
        metaTitle: "Partnership for Boarding Schools in India | Register Your School | BSI",
        metaDescription: "Are you looking to promote your boarding school in India? So get started 'with our school partnership programs'. Register Now!",
        metaKeywords: "Boarding School Registration, Boarding School Partnership, Register Boarding School",
        url: MetaDataDetails.BASE_URL  + "register",
        canonical: MetaDataDetails.BASE_URL + "register",
        ogImage: MetaDataDetails.defaultOgImage
    };
    public static readonly newsPage = {
        Page: "News",
        metaTitle: "Latest Boarding School News and Updates | BSI",
        metaDescription: "Explore our news and updates section for the most recent and latest information on the best boarding schools in India. Discover the news latest updates on school activities, detailed admission criteria, fee structures, and more.",
        metaKeywords: "Latest Boarding School news, School news updates",
        url: MetaDataDetails.BASE_URL  + "latest-news",
        canonical: MetaDataDetails.BASE_URL  + "latest-news",
        ogImage: MetaDataDetails.defaultOgImage
    };
    public static readonly activitiesPage = {
        Page: "Activities",
        metaTitle: "Latest Boarding School Activities Updates | BSI",
        metaDescription: "Explore our activities section for the most up-to-date information on the top boarding schools in India. Discover the latest events, achievements, and notable happenings related to these schools.",
        metaKeywords: "School activities, Boarding school activities",
        url: MetaDataDetails.BASE_URL + "latest-activities",
        canonical: MetaDataDetails.BASE_URL + "latest-activities",
        ogImage: MetaDataDetails.defaultOgImage
    };
    public static readonly contactPage = {
        Page: "Contact Us Page",
        metaTitle: "Contact Us | Find Best Boarding School in India",
        metaDescription: "Contact us to find the best boarding school in India. Get admission guidance, fee details, school amenities, and more. Phone: +91 62-62-63-1113 Email: info@boardingschoolsofindia.com",
        metaKeywords: "Contact BSI, Boarding School of India Contact Details",
        url: MetaDataDetails.BASE_URL + "contact",
        canonical: MetaDataDetails.BASE_URL + "contact",
        ogImage: MetaDataDetails.defaultOgImage
    };
    public static readonly aboutPage = {
        Page: "About Page",
        metaTitle: "About Boarding Schools of India | BSI",
        metaDescription: "Discover the mission, vision, and values of Boarding Schools of India (BSI). Learn how we help parents and students find the best boarding schools in India, providing comprehensive information and guidance for a smooth educational journey.",
        metaKeywords: "Boarding Schools of India, BSI, about BSI, best boarding schools in India, boarding school guide, education, student guidance, school information, boarding school resources",
        url: MetaDataDetails.BASE_URL + "about",
        canonical: MetaDataDetails.BASE_URL + "about",
        ogImage: MetaDataDetails.defaultOgImage
    };
    public static readonly counsellingPage = {
        Page: "Counselling Page",
        metaTitle: "Free School Counselling for Students and Parents",
        metaDescription: "Explore expert counseling services at BSI that provide personalized guidance and support for students navigating career choices, education planning, and personal development. Start your journey to success today!'",
        metaKeywords: "school counselling, career counselling, student counselling, career planning, career assessment, educational guidance",
        url: MetaDataDetails.BASE_URL + "school-counselling",
        canonical: MetaDataDetails.BASE_URL + "school-counselling",
        ogImage: MetaDataDetails.defaultOgImage
    };
 
    public static readonly partnershipPage = {
        Page: "Partnership Page",
        metaTitle: "Partner With Us: List Your School on Boarding Schools of India",
        metaDescription: "Showcase your school to thousands of parents and students. Partner with Boarding Schools of India to increase your visibility, boost admissions, and connect with a targeted audience looking for the best education.",
        metaKeywords: "list your school, school partnership, add school to directory, promote my school, student recruitment platform, school marketing, increase school admissions",
        url: MetaDataDetails.BASE_URL + "partnership",
        canonical: MetaDataDetails.BASE_URL + "partnership",
        ogImage: MetaDataDetails.defaultOgImage
    };
 
}