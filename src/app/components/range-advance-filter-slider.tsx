// 'use client';
// import React from 'react';
// import Slider from 'rc-slider';
// import 'rc-slider/assets/index.css';

// interface RangeSliderProps {
//   value: [number, number];
//   onChange: (range: [number, number]) => void;
// }

// const RangeAdvanceFilterSlider: React.FC<RangeSliderProps> = ({ value, onChange }) => {
//   return (
//     <div className="searchBar-single-wrap mt-2">
//       <Slider
//         range
//         min={0}
//         max={100}
//         value={value}
//         onChange={(values) => {
//           if (Array.isArray(values)) {
//             onChange(values as [number, number]);
//           }
//         }}
//         allowCross={false}
//       />
//       <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 10 }}>
//         <span>Min: {value[0]}</span>
//         <span>Max: {value[1]}</span>
//       </div>
//     </div>
//   );
// };

// export default RangeAdvanceFilterSlider;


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

const RangeAdvanceFilterSlider: React.FC<RangeSliderProps> = ({
  value,
  onChange,
  min = 0,
  max = 100000,
  step = 50
}) => {
  return (
    <div className="searchBar-single-wrap mt-2">
      <Slider
        range
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(values) => {
          if (Array.isArray(values)) {
            onChange(values as [number, number]);
          }
        }}
        allowCross={false}

      />
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 10 }}>
        <span>₹{value[0]}</span>
        <span>₹{value[1]}</span>
      </div>
    </div>
  );
};

export default RangeAdvanceFilterSlider;