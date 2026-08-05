import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaImage, FaAdjust, FaMagic } from 'react-icons/fa';

const ImageProcessor = () => {
  const canvasRef1 = useRef(null);
  const canvasRef2 = useRef(null);
  const canvasRef3 = useRef(null);


  useEffect(() => {
    const img = new Image();
    img.src = '/photo.jpeg';
    img.onload = () => {
      processImage(img);
    };
  }, []);

  const processImage = (img) => {
    const c1 = canvasRef1.current;
    const c2 = canvasRef2.current;
    const c3 = canvasRef3.current;
    
    if (!c1 || !c2 || !c3) return;

    // Set sizes (using a fixed aspect ratio or scaled down for display)
    const maxWidth = 400;
    const scale = Math.min(1, maxWidth / img.width);
    const w = img.width * scale;
    const h = img.height * scale;

    [c1, c2, c3].forEach(c => {
      c.width = w;
      c.height = h;
    });

    const ctx1 = c1.getContext('2d');
    const ctx2 = c2.getContext('2d');
    const ctx3 = c3.getContext('2d');

    // 1. Raw Image (Grayscale)
    ctx1.drawImage(img, 0, 0, w, h);
    let imgData = ctx1.getImageData(0, 0, w, h);
    let data = imgData.data;

    let min = 255;
    let max = 0;
    const scaledGrays = new Float32Array(w * h);

    for (let i = 0; i < data.length; i += 4) {
      let r = data[i], g = data[i+1], b = data[i+2];
      let gray = 0.299 * r + 0.587 * g + 0.114 * b;
      
      // Update canvas 1 to show grayscale
      data[i] = gray;
      data[i+1] = gray;
      data[i+2] = gray;

      // Calculate scaled for canvas 2
      let scaled = Math.min(255, gray * 1.4);
      scaledGrays[i/4] = scaled;

      if (scaled < min) min = scaled;
      if (scaled > max) max = scaled;
    }
    ctx1.putImageData(imgData, 0, 0);

    // 2. Scaled
    let imgData2 = ctx2.createImageData(w, h);
    for (let i = 0; i < imgData2.data.length; i += 4) {
      let val = scaledGrays[i/4];
      imgData2.data[i] = val;
      imgData2.data[i+1] = val;
      imgData2.data[i+2] = val;
      imgData2.data[i+3] = 255;
    }
    ctx2.putImageData(imgData2, 0, 0);

    // 3. Contrast Enhanced
    let imgData3 = ctx3.createImageData(w, h);
    for (let i = 0; i < imgData3.data.length; i += 4) {
      let val = scaledGrays[i/4];
      let normalized = ((val - min) / (max - min)) * 255;
      imgData3.data[i] = normalized;
      imgData3.data[i+1] = normalized;
      imgData3.data[i+2] = normalized;
      imgData3.data[i+3] = 255;
    }
    ctx3.putImageData(imgData3, 0, 0);
  };

  return (
    <section id="vision" className="py-20 relative border-t border-[#3B82F6]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-12 flex items-center gap-4">
          <h2 className="text-3xl md:text-4xl font-bold font-sans tracking-widest text-white">
            <span className="text-[#3B82F6]">05.</span> IMAGE_PROCESSING
          </h2>
          <div className="h-[1px] flex-1 bg-gradient-to-r from-[#3B82F6]/50 to-transparent"></div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card p-8 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#3B82F6]/10 rounded-full blur-3xl transition-all duration-500"></div>
          
          <div className="text-gray-300 font-sans mb-8 relative z-10">
            <p className="mb-2 text-[#3B82F6]">&gt; SYSTEM.INIT_VISION_MODULE()</p>
            <p className="mb-2">&gt; Loading source: photo.jpeg...</p>
            <p className="mb-2">&gt; Applying OpenCV algorithms...</p>
            <p className="text-[#6366F1]">&gt; Status: Grayscale, Scale, Min-Max Normalization completed.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
            
            {/* Raw Grayscale */}
            <div className="flex flex-col items-center group">
              <div className="flex items-center gap-2 text-[#3B82F6] font-sans mb-4 text-sm md:text-base">
                <FaImage />
                <span>1. RAW_GRAYSCALE</span>
              </div>
              <div className="relative p-2 border border-[#3B82F6]/30 rounded bg-black/50 group-hover:border-[#3B82F6] transition-colors w-full">
                <canvas ref={canvasRef1} className="w-full h-auto rounded mx-auto"></canvas>
              </div>
            </div>

            {/* Scaled */}
            <div className="flex flex-col items-center group">
              <div className="flex items-center gap-2 text-[#6366F1] font-sans mb-4 text-sm md:text-base">
                <FaAdjust />
                <span>2. SCALED (x1.4)</span>
              </div>
              <div className="relative p-2 border border-[#6366F1]/30 rounded bg-black/50 group-hover:border-[#6366F1] transition-colors w-full">
                <canvas ref={canvasRef2} className="w-full h-auto rounded mx-auto"></canvas>
              </div>
            </div>

            {/* Contrast Enhanced */}
            <div className="flex flex-col items-center group">
              <div className="flex items-center gap-2 text-[#14B8A6] font-sans mb-4 text-sm md:text-base">
                <FaMagic />
                <span>3. CONTRAST_ENHANCED</span>
              </div>
              <div className="relative p-2 border border-[#14B8A6]/30 rounded bg-black/50 group-hover:border-[#14B8A6] transition-colors shadow-lg w-full">
                <canvas ref={canvasRef3} className="w-full h-auto rounded mx-auto"></canvas>
              </div>
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ImageProcessor;
