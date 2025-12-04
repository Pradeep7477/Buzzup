'use client'
import React, { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import Lightbox from "yet-another-react-lightbox"
import "yet-another-react-lightbox/styles.css"

// Props interface
interface GalleriesProps {
  images: string[];
}

const Galleries: React.FC<GalleriesProps> = ({ images }) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [currentImageIndex, setCurrentImageIndex] = useState<number>(0);

  const handleImageClick = (index: number) => {
    setCurrentImageIndex(index);
    setIsOpen(true);
  };

  const slides = images.map((image) => ({ src: image }));

  if (!images || images.length === 0) return null;

  return (
    <div className="listingSingleblock mb-4" id="Galleries">
      <div className="SingleblockHeader">
        <Link
          data-bs-toggle="collapse"
          data-parent="#gallery"
          data-bs-target="#gallery"
          aria-controls="gallery"
          href="#"
          aria-expanded="false"
          className="collapsed"
        >
          <h4 className="listingcollapseTitle">Gallery</h4>
        </Link>
      </div>

      <div id="gallery" className="panel-collapse collapse show">
        <div className="card-body p-4 pt-2">
          <ul className="row align-items-center justify-content-center g-3 p-0">
            {images.map((img, index) => (
              <li className="col-xl-4 col-lg-4 col-md-6 col-sm-6 col-6" key={index}>
                <Link
                  href="#"
                  className="mfp-gallery d-block"
                  onClick={() => handleImageClick(index)}
                >
                  <Image
                    src={img || ""}
                    width={0}
                    height={0}
                    sizes="100vw"
                    style={{ width: '100%', height: '100%' }}
                    className="img-fluid rounded"
                    alt={`Gallery Image ${index + 1}`}
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <Lightbox
        open={isOpen}
        close={() => setIsOpen(false)}
        slides={slides}
        index={currentImageIndex}
      />
    </div>
  );
};

export default Galleries;
