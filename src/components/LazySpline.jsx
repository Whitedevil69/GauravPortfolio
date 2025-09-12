
import React, { Suspense } from 'react';
import { useInView } from 'react-intersection-observer';

// Lazily import the original Spline component
const Spline = React.lazy(() => import('@splinetool/react-spline'));

const LazySpline = ({ scene, onLoad }) => {
  const { ref, inView } = useInView({
    // `triggerOnce: true` ensures the Spline scene is loaded only once
    triggerOnce: true, 
    // `rootMargin` pre-loads the scene 200px before it enters the viewport
    rootMargin: '200px 0px', 
  });

  return (
    <div ref={ref} style={{ minHeight: '500px', width: '100%' }}>
      {inView ? (
        // Suspense provides a fallback while the Spline component itself is loading
        <Suspense fallback={<div className="spline-loading-fallback"></div>}>
          <Spline scene={scene} onLoad={onLoad} />
        </Suspense>
      ) : (
        // While not in view, render a simple placeholder to maintain layout
        <div className="spline-placeholder"></div>
      )}
    </div>
  );
};

export default LazySpline;
