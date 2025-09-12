import React from 'react';
import './Aurora.css';

const Aurora = ({ colorStops, speed }) => {
  const style = {
    '--color-stops': colorStops.join(', '),
    '--speed': speed ? `${1 / speed * 5}s` : '10s', // A simple way to use speed
  };

  return <div className="aurora-background" style={style}></div>;
};

export default Aurora;
