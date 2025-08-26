import React from 'react'
import { generatePageMetadata } from '../data/metadata';
import { MetaDataDetails } from '../data/seo-mata-data-details';

export const generateMetadata = () => generatePageMetadata(MetaDataDetails?.aboutPage);
export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <>
        { children }
        </>
    )
}
