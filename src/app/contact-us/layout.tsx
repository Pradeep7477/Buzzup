import React from 'react'
import { generatePageMetadata } from '../data/metadata';
import { MetaDataDetails } from '../data/seo-mata-data-details';

export const generateMetadata = () => generatePageMetadata(MetaDataDetails?.contactPage);
export default function ContactLayout({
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
