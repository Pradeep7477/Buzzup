'use client';
import React from 'react';
import dynamic from 'next/dynamic';
import { FaLocationDot } from 'react-icons/fa6';
import { BiSearch } from 'react-icons/bi';

const Select = dynamic(() => import('react-select'), { ssr: false });


type FormThreeProps = {
  onSearch?: (params: {
    keyword: string;
    location: string;
    category: string;
  }) => void;
};

export default function FormThree({ onSearch }: FormThreeProps) {
  const [keyword, setKeyword] = React.useState('');
  const [location, setLocation] = React.useState('');
  const [category, setCategory] = React.useState('');

  const options = [
    { value: 'clubs', label: 'Clubs' },
    { value: 'pubs', label: 'Pubs' },
    { value: 'event', label: 'Events' },
    { value: 'liquor-store', label: 'Liquor Store' }

  ];

  const handleSearch = () => {
    if (typeof onSearch === 'function') {
      onSearch({ keyword, location, category });
    } else {
      console.warn('onSearch function is not provided.');
    }
  };

  return (
    <div className="row align-items-start justify-content-center">
      <div className="col-xl-11 col-lg-12 col-md-12 col-sm-12">
        <div className="heroSearch style-02">
          <div className="row gx-lg-2 gx-md-2 gx-3 gy-sm-2 gy-2">
            <div className="col-xl-4 col-lg-3 col-md-12 col-sm-12">
              <input
                type="text"
                className="form-control"
                placeholder="What are you looking for?"
                onChange={(e) => setKeyword(e.target.value)}
              />
            </div>
            <div className="col-xl-3 col-lg-3 col-md-12 col-sm-12 position-relative">
              <input
                type="text"
                className="form-control"
                placeholder="Location"
                onChange={(e) => setLocation(e.target.value)}
              />
              <span className="position-absolute top-50 end-0 translate-middle-y me-2">
                <FaLocationDot className="text-muted opacity-50 fs-5" />
              </span>
            </div>
            <div className="col-xl-3 col-lg-3 col-md-12 col-sm-12">
              <Select
                placeholder="Category"
                options={options}
                onChange={(e: any) => setCategory(e?.value || '')}
                className="categories form-control"
              />
            </div>
            <div className="col-xl-2 col-lg-3 col-md-12 col-sm-12">
              <button
                type="button"
                className="btn btn-primary full-width"
                onClick={handleSearch}
              >
                <BiSearch className="me-2" /> Search
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
