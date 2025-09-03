import React from 'react'
import { generatePageMetadata } from '../data/metadata';
import { MetaDataDetails } from '../data/seo-mata-data-details';

export const generateMetadata = () => generatePageMetadata(MetaDataDetails?.RegisterPage);
export default function RegisterPageLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <>
            {children}
        </>
    )
}