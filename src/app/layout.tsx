import 'bootstrap/dist/css/bootstrap.css';
import './style/scss/style.scss';
import 'animate.css/animate.css';
import './globals.css'; 
import { GoogleOAuthProvider } from '@react-oauth/google';
import { MapProvider } from '@/google-maps/map-provider';
import { LocationProvider } from './context/LocationContext';
import { generatePageMetadata } from './data/metadata';
import { MetaDataDetails } from './data/seo-mata-data-details';
import { Providers } from './providers';

const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;

if (!clientId) {
  console.warn('NEXT_PUBLIC_GOOGLE_CLIENT_ID is not defined. Google OAuth may not work properly.');
}

export const generateMetadata = () => generatePageMetadata(MetaDataDetails?.homePage);

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script 
          src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js" 
          integrity="sha384-YvpcrYf0tY3lHB60NNkmXc5s9fDVZLESaAA55NDzOxhy9GkcIdslK1eN7N6jIeHz" 
          crossOrigin="anonymous"
          async
          defer
        />
        
        <link 
          rel="stylesheet" 
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css" 
          integrity="sha512-Evv84Mr4kqVGRNSgIGL/F/aIDqQb7xQ2vcrdIwxfjThSH8CSR7PBEakCr51Ck+w+/U6swU2Im1vVX0SVk9ABhg==" 
          crossOrigin="anonymous" 
          referrerPolicy="no-referrer" 
        />
        
        <link rel="preconnect" href="https://cdn.jsdelivr.net" />
        <link rel="preconnect" href="https://cdnjs.cloudflare.com" />
        
        <link rel="icon" href="/favicon.ico" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#000000" />
      </head>
      
      <body className="antialiased" style={{ height: '100vh', width: '100vw', margin: 0, padding: 0 }}>
        <Providers>
          <GoogleOAuthProvider clientId={clientId || ''}>
            <LocationProvider>
              <MapProvider>
                {children}
              </MapProvider>
            </LocationProvider>
          </GoogleOAuthProvider>
        </Providers>
      </body>
    </html>
  );
}