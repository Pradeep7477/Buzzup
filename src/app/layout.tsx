

import 'bootstrap/dist/css/bootstrap.css'
import './style/scss/style.scss'
import 'animate.css/animate.css'
import './globals.css';
import { GoogleOAuthProvider } from '@react-oauth/google';
import { MapProvider } from '@/google-maps/map-provider';
import { LocationProvider } from './getLocation';
import { generatePageMetadata } from './data/metadata';
import { MetaDataDetails } from './data/seo-mata-data-details';
import { Providers } from './providers';

const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID!;
// import type { Metadata } from 'next';

// export const metadata: Metadata = {
//   title: "Chugcart - Next Ts Business Directory & Listing Template",
//   description: "Chugcart - Next Ts Business Directory & Listing Template",
// };


export const generateMetadata = () => generatePageMetadata(MetaDataDetails?.homePage);
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css" integrity="sha512-Evv84Mr4kqVGRNSgIGL/F/aIDqQb7xQ2vcrdIwxfjThSH8CSR7PBEakCr51Ck+w+/U6swU2Im1vVX0SVk9ABhg==" crossOrigin="anonymous" referrerPolicy="no-referrer" />
      </head>
      <body className={``} style={{ height: '100vh', width: '100vw' }} >
        <Providers>
          <GoogleOAuthProvider clientId={clientId}>
            <MapProvider>
              <LocationProvider>
                {children}
              </LocationProvider>
            </MapProvider>
          </GoogleOAuthProvider>
        </Providers>
      </body>
    </html>
  );
}