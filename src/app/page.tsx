"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Check } from "lucide-react";
import { products } from "@/data/products";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductBottleScroll from "@/components/ProductBottleScroll";

export default function Home() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const product = products[currentIndex];

  useEffect(() => {
    window.scrollTo(0, 0);
    // Update global CSS variable for background
    document.documentElement.style.setProperty('--product-gradient', product.gradient);
  }, [currentIndex, product.gradient]);

  const nextFlavor = () => {
    setCurrentIndex((prev) => (prev + 1) % products.length);
  };

  const prevFlavor = () => {
    setCurrentIndex((prev) => (prev - 1 + products.length) % products.length);
  };

  return (
    <main className="min-h-screen relative">
      <Navbar />

      {/* Navigation Arrows */}
      <button 
        onClick={prevFlavor}
        className="fixed left-4 top-1/2 -translate-y-1/2 z-40 p-4 rounded-full bg-white/5 border border-white/10 hover:bg-white/20 backdrop-blur-md transition-all text-white group"
      >
        <ChevronLeft className="group-hover:-translate-x-1 transition-transform" />
      </button>
      
      <button 
        onClick={nextFlavor}
        className="fixed right-4 top-1/2 -translate-y-1/2 z-40 p-4 rounded-full bg-white/5 border border-white/10 hover:bg-white/20 backdrop-blur-md transition-all text-white group"
      >
        <ChevronRight className="group-hover:translate-x-1 transition-transform" />
      </button>

      {/* Pill Menu */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-40 flex gap-2 p-2 bg-black/40 backdrop-blur-xl border border-white/10 rounded-full shadow-2xl">
        {products.map((p, idx) => (
          <button
            key={p.id}
            onClick={() => setCurrentIndex(idx)}
            className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
              idx === currentIndex
                ? "bg-white text-black"
                : "text-white/70 hover:text-white hover:bg-white/10"
            }`}
          >
            {p.name}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={product.id}
          initial={{ opacity: 0, filter: "blur(20px)" }}
          animate={{ opacity: 1, filter: "blur(0px)" }}
          exit={{ opacity: 0, filter: "blur(20px)" }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="flex flex-col w-full"
        >
          {/* Scroll Experience */}
          <ProductBottleScroll product={product} />

          {/* Details Section */}
          <div className="text-white relative z-10 pt-32 pb-24 px-6 rounded-t-[3rem] shadow-[0_-20px_50px_rgba(0,0,0,0.5)] bg-transparent">
            <div className="max-w-7xl mx-auto">
              <motion.div 
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
              >
                <div className="space-y-8">
                  <h3 className="text-4xl md:text-5xl font-bold">{product.detailsSection.title}</h3>
                  <p className="text-xl text-gray-300 leading-relaxed font-light">
                    {product.detailsSection.description}
                  </p>
                  <div className="flex gap-4 flex-wrap">
                    {product.features.map((feature, idx) => (
                      <span key={idx} className="px-4 py-2 rounded-full bg-white/10 border border-white/20 text-sm font-medium">
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
                
                {/* Stats Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                  {product.stats.map((stat, idx) => (
                    <div key={idx} className="bg-white/5 border border-white/10 p-6 rounded-3xl flex flex-col items-center justify-center text-center space-y-2 aspect-square">
                      <span className="text-4xl font-bold bg-clip-text text-transparent" style={{ backgroundImage: product.gradient }}>
                        {stat.val}
                      </span>
                      <span className="text-sm text-gray-400 uppercase tracking-widest">{stat.label}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Freshness Section */}
              <motion.div 
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className="mt-32 text-center max-w-4xl mx-auto space-y-8"
              >
                <h3 className="text-4xl md:text-5xl font-bold">{product.freshnessSection.title}</h3>
                <p className="text-xl text-gray-300 leading-relaxed font-light">
                  {product.freshnessSection.description}
                </p>
              </motion.div>
            </div>
          </div>

          {/* Buy Now Section */}
          <div className="text-white py-32 px-6 relative z-10 bg-transparent">
            <div className="max-w-5xl mx-auto">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="border p-8 md:p-12 rounded-[3rem] flex flex-col md:flex-row gap-12 items-center justify-between bg-black/20 border-white/20 backdrop-blur-xl shadow-2xl"
              >
                <div className="space-y-6 flex-1">
                  <div>
                    <h2 className="text-4xl font-bold mb-2">{product.name}</h2>
                    <p className="text-gray-400">{product.description}</p>
                  </div>
                  
                  <div className="flex items-end gap-4">
                    <span className="text-6xl font-bold">{product.buyNowSection.price}</span>
                    <span className="text-gray-400 pb-2">{product.buyNowSection.unit}</span>
                  </div>

                  <ul className="space-y-3 pt-4">
                    <li className="flex items-center gap-3 text-gray-300">
                      <Check className="text-green-500" size={20} />
                      {product.buyNowSection.deliveryPromise}
                    </li>
                    <li className="flex items-center gap-3 text-gray-300">
                      <Check className="text-green-500" size={20} />
                      {product.buyNowSection.returnPolicy}
                    </li>
                  </ul>
                </div>

                <div className="w-full md:w-auto flex flex-col gap-4">
                  <button className="w-full md:w-64 py-5 rounded-2xl text-xl font-bold text-white shadow-2xl hover:scale-105 transition-transform" style={{ background: product.gradient }}>
                    Add to Cart
                  </button>
                  <div className="flex gap-2 justify-center">
                    {product.buyNowSection.processingParams.map((param, idx) => (
                      <span key={idx} className="text-xs text-gray-500 uppercase tracking-wider bg-gray-800 px-3 py-1 rounded-full">
                        {param}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Next Flavor Button */}
          <div className="text-white pb-32 pt-16 px-6 relative z-10 flex justify-center bg-transparent">
            <motion.button
              onClick={nextFlavor}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group relative overflow-hidden px-12 py-16 rounded-[4rem] w-full max-w-4xl flex flex-col items-center justify-center gap-6 border bg-black/20 border-white/20 backdrop-blur-xl shadow-2xl"
            >
              <div className="absolute inset-0 opacity-20 group-hover:opacity-40 transition-opacity duration-700" style={{ background: products[(currentIndex + 1) % products.length].gradient }} />
              <span className="text-gray-400 uppercase tracking-widest text-sm relative z-10">Continue the Journey</span>
              <div className="flex items-center gap-6 relative z-10">
                <span className="text-4xl md:text-6xl font-bold">Discover {products[(currentIndex + 1) % products.length].name}</span>
                <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center text-black">
                  <ChevronRight size={32} />
                </div>
              </div>
            </motion.button>
          </div>
          
          <Footer transparent={true} />
        </motion.div>
      </AnimatePresence>
    </main>
  );
}
