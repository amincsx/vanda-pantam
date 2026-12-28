'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/types';
import { formatPriceInFarsi } from '@/lib/utils';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const pointerStart = useRef<{ pointerId: number; x: number } | null>(null);
  const images = product.gallery?.length
    ? product.gallery
    : [product.images.front, product.images.side, product.images.back, product.images.sideView];

  const minSwipeDistance = 50;

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.target instanceof Element && e.target.closest('button')) return;
    pointerStart.current = { pointerId: e.pointerId, x: e.clientX };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const start = pointerStart.current;
    pointerStart.current = null;
    if (!start || start.pointerId !== e.pointerId) return;

    const distance = start.x - e.clientX;
    if (distance > minSwipeDistance) nextImage();
    else if (distance < -minSwipeDistance) prevImage();
  };

  const handlePointerCancel = () => {
    pointerStart.current = null;
  };

  return (
    <div className="flex h-full flex-col bg-white/5 backdrop-blur-md border border-white/10 rounded-xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-[1.02] sm:hover:scale-105 hover:bg-white/10">
      {/* Image Container with Glass Circles */}
      <div
        className="relative h-64 sm:h-80 md:h-96 group bg-black cursor-grab active:cursor-grabbing"
        style={{ touchAction: 'pan-y' }}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
      >
        <Image
          src={images[currentImageIndex]}
          alt={`${product.name} view`}
          fill
          draggable={false}
          className="object-contain transition-all duration-500 ease-in-out"
        />

        {/* Image Navigation Dots */}
        <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex gap-1.5">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentImageIndex(index)}
              className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${currentImageIndex === index
                ? 'bg-yellow-400 w-6'
                : 'bg-white/50 hover:bg-white/70'
                }`}
              title=""
            />
          ))}
        </div>

        {/* Image Label */}
        <div className="absolute bottom-2 sm:bottom-3 left-2 sm:left-3 bg-black/30 backdrop-blur-sm text-white px-2 py-1 rounded text-xs font-medium">
        </div>
      </div>

      {/* Content with Glass Effect */}
      <div className="flex flex-1 flex-col p-4 sm:p-6 bg-gradient-to-b from-white/5 to-white/0">
        <h3 className="text-base sm:text-lg font-bold text-white mb-1.5 sm:mb-2">{product.name}</h3>
        <p className="text-gray-300 text-xs sm:text-sm mb-2.5 sm:mb-3 line-clamp-2 leading-relaxed">{product.description}</p>

        {product.features && product.features.length > 0 && (
          <div className="mb-2.5 sm:mb-3">
            <h4 className="text-yellow-400 font-semibold mb-1 text-xs">ویژگی‌ها:</h4>
            <ul className="text-gray-300 text-xs space-y-0.5">
              {product.features.slice(0, 2).map((feature, index) => (
                <li key={index} className="flex items-center gap-2">
                  <span className="w-1 h-1 bg-yellow-400 rounded-full flex-shrink-0"></span>
                  <span className="text-xs">{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-auto flex justify-between items-center pt-2">
          {product.price ? (
            <span className="text-yellow-400 font-bold text-base sm:text-lg">
              {formatPriceInFarsi(product.price)} تومان
            </span>
          ) : (
            <span className="text-gray-400 text-sm">قیمت اعلام نشده</span>
          )}
          <Link
            href={`/products/${product.id}`}
            className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-gray-900 px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg text-sm sm:text-base font-semibold transition-all duration-200 shadow-lg hover:shadow-xl touch-target"
          >
            مشاهده جزئیات
          </Link>
        </div>
      </div>
    </div>
  );
}
