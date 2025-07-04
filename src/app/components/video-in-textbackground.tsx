'use client';
import React from 'react';

export default function TextwithVideo() {
  return (
    <div style={styles.wrapper}>
      <video autoPlay loop muted playsInline style={styles.video}>
        <source src="/img/6969497-hd_1920_1080_25fps.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      <div style={styles.overlay}>
        <h2 style={styles.heading}>
          EXPERIENCE<br />YOUR <br /> BEST NIGHT
        </h2>
      </div>
    </div>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  wrapper: {
    position: 'relative',
    width: '100%',
    height: '100%',
    borderRadius: 'inherit',
    overflow: 'hidden',
  },
  video: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  overlay: {
    position: 'absolute',
    inset: 0,
    background: '#000',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    mixBlendMode: 'multiply',
    padding: '0 0vw',
    borderRadius: 'inherit',
  },
  heading: {
    color: '#fff',
    fontSize: '5vw',
    fontWeight: 900,
    textAlign: 'center',
    textTransform: 'uppercase',
    lineHeight: 1.2,
    margin: 0,
  },
};
