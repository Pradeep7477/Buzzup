import { generatePageMetadata } from '@/app/data/metadata';
import { MetaDataDetails } from '@/app/data/seo-mata-data-details';
import React from 'react'

export const generateMetadata = () => generatePageMetadata(MetaDataDetails?.advanceSearchPage);
export default function AdvanceSearchLayout({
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
