"use client";

import { motion, MotionValue, useTransform } from "framer-motion";
import { Product } from "@/data/products";

interface ProductTextOverlaysProps {
  product: Product;
  scrollYProgress: MotionValue<number>;
}

export default function ProductTextOverlays({ product, scrollYProgress }: ProductTextOverlaysProps) {
  // Section 1: Intro (visible 0 to 0.2)
  const opacity1 = useTransform(scrollYProgress, [0, 0.1, 0.2, 0.25], [1, 1, 0, 0]);
  const y1 = useTransform(scrollYProgress, [0, 0.2], [0, -50]);

  // Section 2 (visible 0.25 to 0.45)
  const opacity2 = useTransform(scrollYProgress, [0.2, 0.25, 0.4, 0.45], [0, 1, 1, 0]);
  const y2 = useTransform(scrollYProgress, [0.2, 0.4], [50, -50]);

  // Section 3 (visible 0.5 to 0.7)
  const opacity3 = useTransform(scrollYProgress, [0.45, 0.5, 0.65, 0.7], [0, 1, 1, 0]);
  const y3 = useTransform(scrollYProgress, [0.45, 0.65], [50, -50]);

  // Section 4 (visible 0.75 to 1.0)
  const opacity4 = useTransform(scrollYProgress, [0.7, 0.75, 0.9, 1], [0, 1, 1, 1]);
  const y4 = useTransform(scrollYProgress, [0.7, 1], [50, 0]);

  return (
    <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
      {/* Section 1 */}
      <motion.div
        style={{ opacity: opacity1, y: y1 }}
        className="absolute text-center max-w-4xl px-4"
      >
        <h2 className="text-6xl md:text-8xl font-bold tracking-tighter mb-4 text-white drop-shadow-lg">
          {product.section1.title}
        </h2>
        <p className="text-2xl md:text-4xl text-white/90 font-light drop-shadow-md">
          {product.section1.subtitle}
        </p>
      </motion.div>

      {/* Section 2 */}
      <motion.div
        style={{ opacity: opacity2, y: y2 }}
        className="absolute text-center max-w-4xl px-4"
      >
        <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-4 text-white drop-shadow-lg">
          {product.section2.title}
        </h2>
        <p className="text-xl md:text-3xl text-white/90 font-light drop-shadow-md">
          {product.section2.subtitle}
        </p>
      </motion.div>

      {/* Section 3 */}
      <motion.div
        style={{ opacity: opacity3, y: y3 }}
        className="absolute text-center max-w-4xl px-4"
      >
        <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-4 text-white drop-shadow-lg">
          {product.section3.title}
        </h2>
        <p className="text-xl md:text-3xl text-white/90 font-light drop-shadow-md">
          {product.section3.subtitle}
        </p>
      </motion.div>

      {/* Section 4 */}
      <motion.div
        style={{ opacity: opacity4, y: y4 }}
        className="absolute text-center max-w-4xl px-4"
      >
        <h2 className="text-6xl md:text-8xl font-bold tracking-tighter mb-4 text-white drop-shadow-lg">
          {product.section4.title}
        </h2>
        <p className="text-xl md:text-3xl text-white/90 font-light drop-shadow-md">
          {product.section4.subtitle}
        </p>
      </motion.div>
    </div>
  );
}
