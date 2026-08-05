import React, { useEffect, useRef, useState } from 'react';
import Globe from 'react-globe.gl';

const ThreatMap = () => {
  const globeRef = useRef();
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  // Generate random dummy data for attack routes
  const N = 20;
  const arcsData = [...Array(N).keys()].map(() => ({
    startLat: (Math.random() - 0.5) * 180,
    startLng: (Math.random() - 0.5) * 360,
    endLat: (Math.random() - 0.5) * 180,
    endLng: (Math.random() - 0.5) * 360,
    color: ['#14B8A6', '#3B82F6', '#6366F1'][Math.floor(Math.random() * 3)]
  }));

  const places = arcsData.map(arc => ({
    lat: arc.startLat,
    lng: arc.startLng,
    size: Math.random() * 0.5 + 0.1,
    color: arc.color
  }));

  useEffect(() => {
    // Auto-rotate
    if (globeRef.current) {
      globeRef.current.controls().autoRotate = true;
      globeRef.current.controls().autoRotateSpeed = 1;
    }
  }, []);

  useEffect(() => {
    const handleResize = () => {
      const container = document.getElementById('globe-container');
      if (container) {
        setDimensions({
          width: container.clientWidth,
          height: container.clientHeight
        });
      }
    };

    window.addEventListener('resize', handleResize);
    handleResize(); // Initial call

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <section id="threat-map" className="py-20 relative border-t border-[#3B82F6]/20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="mb-8 flex items-center gap-4">
          <h2 className="text-3xl md:text-4xl font-bold font-sans tracking-widest text-white">
            <span className="text-[#3B82F6]">04.</span> GLOBAL_ANALYTICS
          </h2>
          <div className="h-[1px] flex-1 bg-gradient-to-r from-[#3B82F6]/50 to-transparent"></div>
        </div>

        <div className="relative w-full h-[500px] md:h-[600px] rounded-2xl overflow-hidden glass-card" id="globe-container">
          
          <div className="absolute top-4 left-4 z-10 font-sans text-xs md:text-sm bg-black/60 p-3 rounded border border-[#14B8A6]/30 text-gray-300 backdrop-blur-sm">
            <div className="text-[#14B8A6] font-bold mb-1">GLOBAL TRAFFIC ANALYTICS</div>
            <div>MONITORING: 1,492 NODES</div>
            <div>ACTIVE VISITORS: {N}</div>
            <div className="flex items-center gap-2 mt-2">
              <span className="w-2 h-2 rounded-full bg-[#14B8A6] animate-pulse"></span>
              High Traffic
              <span className="w-2 h-2 rounded-full bg-[#6366F1] ml-2"></span>
              Medium Traffic
              <span className="w-2 h-2 rounded-full bg-[#3B82F6] ml-2"></span>
              Standard
            </div>
          </div>

          {dimensions.width > 0 && (
            <Globe
              ref={globeRef}
              width={dimensions.width}
              height={dimensions.height}
              globeImageUrl="//unpkg.com/three-globe/example/img/earth-dark.jpg"
              bumpImageUrl="//unpkg.com/three-globe/example/img/earth-topology.png"
              backgroundImageUrl="//unpkg.com/three-globe/example/img/night-sky.png"
              arcsData={arcsData}
              arcColor="color"
              arcDashLength={() => Math.random() * 0.5 + 0.1}
              arcDashGap={() => Math.random() * 2 + 0.5}
              arcDashAnimateTime={() => Math.random() * 2000 + 1500}
              pointsData={places}
              pointColor="color"
              pointAltitude={0.01}
              pointRadius="size"
              pointsMerge={true}
              backgroundColor="#050505"
            />
          )}
          
          {/* Overlay grid */}
          <div className="absolute inset-0 pointer-events-none bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0iTTAgMGg0MHY0MEgweiIgZmlsbD0ibm9uZSIvPjxwYXRoIGQ9Ik0wIDM5LjVMMCAwbDM5LjUgMCIgc3Ryb2tlPSJyZ2JhKDAsIDI1NSwgNjUsIDAuMSkiIHN0cm9rZS13aWR0aD0iMSIgZmlsbD0ibm9uZSIvPjwvc3ZnPg==')] opacity-30 mix-blend-overlay"></div>
        </div>
      </div>
    </section>
  );
};

export default ThreatMap;
