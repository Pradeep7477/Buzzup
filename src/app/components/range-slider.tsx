// 'use client'
// import React, { useState } from 'react'
// import Slider from 'rc-slider';
// import '../../../node_modules/rc-slider/assets/index.css'

// export default function RangeSlider() {

//     const [range, setRange] = useState([20, 80]); 

//         const handleRangeChange = (values:any) => {
//             if (Array.isArray(values)) {
//             setRange(values);
//             }
//         };

//   return (
//     <div className="searchBar-single-wrap mt-2">
//         <Slider
//             range 
//             min={0}
//             max={100}
//             defaultValue={[20, 80]} 
//             value={range}
//             onChange={handleRangeChange} 
//             allowCross={false} 
//         />
//         <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 10 }}>
//             <span>Min: {range[0]}</span>
//             <span>Max: {range[1]}</span>
//         </div>
//     </div>
//   )
// }


'use client';
import React from 'react';
import Slider from 'rc-slider';
import 'rc-slider/assets/index.css';

interface RangeSliderProps {
    value: [number, number];
    onChange: (range: [number, number]) => void;
    min?: number;
    max?: number;
    step?: number;
}

const RangeSlider: React.FC<RangeSliderProps> = ({
    value,
    onChange,
    min = 0,
    max = 100,
    step = 5
}) => {
    const handleRangeChange = (values: any) => {
        if (Array.isArray(values)) {
            onChange(values as [number, number]);
        }
    };

    return (
        <div className="searchBar-single-wrap mt-2">
            <Slider
                range
                min={min}
                max={max}
                step={step}
                value={value}
                onChange={handleRangeChange}
                allowCross={false}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 10 }}>
                <span>{value[0]} km</span>
                <span>{value[1]} km</span>
            </div>
        </div>
    );
};

export default RangeSlider;