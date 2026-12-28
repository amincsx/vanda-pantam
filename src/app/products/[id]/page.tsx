'use client';

import { useRef, useState, use } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { products } from '@/data/products';
import { notFound } from 'next/navigation';
import { formatPriceInFarsi } from '@/lib/utils';

interface ProductDetailPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default function ProductDetailPage({ params }: ProductDetailPageProps) {
  const { id } = use(params);
  const productId = parseInt(id);
  const product = products.find(p => p.id === productId);

  if (!product) {
    notFound();
  }

  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const pointerStart = useRef<{ pointerId: number; x: number } | null>(null);
  const images = product.gallery?.length
    ? product.gallery
    : [product.images.front, product.images.side, product.images.back, product.images.sideView];

  // Minimum swipe distance (in px)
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
    <div className="min-h-screen relative bg-[#080808]">
      {/* Content layer */}
      <div className="relative z-10">
        <div className="container mx-auto px-4 py-12">
          {/* Breadcrumb */}
          <nav className="mb-6 sm:mb-8 px-2 sm:px-0">
            <Link
              href="/order"
              className="inline-block py-2 text-yellow-500 hover:text-yellow-400 transition-colors duration-200 touch-target"
            >
              ← بازگشت به محصولات
            </Link>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 md:gap-12 px-2 sm:px-0">
            {/* Product Images */}
            <div className="space-y-4 sm:space-y-6">
              {/* Main Image */}
              <div
                className="relative h-[400px] sm:h-[500px] md:h-[600px] lg:h-[700px] bg-black border border-white/10 rounded-xl overflow-hidden cursor-grab active:cursor-grabbing"
                style={{ touchAction: 'pan-y' }}
                onPointerDown={handlePointerDown}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerCancel}
              >
                <Image
                  src={images[currentImageIndex]}
                  alt={`${product.name}`}
                  fill
                  draggable={false}
                  className="object-contain transition-all duration-500 ease-in-out"
                  priority
                />

                {/* Image Navigation Dots */}
                <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex gap-2">
                  {images.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`h-1.5 rounded-full transition-all duration-300 ${currentImageIndex === index
                        ? 'bg-yellow-400 w-8'
                        : 'bg-white/50 hover:bg-white/70 w-1.5'
                        }`}
                      title=""
                    />
                  ))}
                </div>

                {/* Image Label */}
                <div className="absolute bottom-2 left-2 sm:bottom-4 sm:left-4 bg-black/30 backdrop-blur-sm text-white px-2 py-1 sm:px-3 sm:py-2 rounded-lg text-xs sm:text-sm font-medium">
                </div>
              </div>

              {/* Thumbnail Images */}
              <div className="grid grid-cols-4 gap-2 sm:gap-3">
                {images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`relative h-16 sm:h-20 md:h-24 rounded-lg sm:rounded-xl overflow-hidden border-2 transition-all duration-300 bg-black touch-target ${currentImageIndex === index
                      ? 'border-yellow-500/80 shadow-lg shadow-yellow-500/30'
                      : 'border-white/20 hover:border-white/40'
                      }`}
                  >
                    <Image
                      src={image}
                      alt={`${product.name} thumbnail ${index + 1}`}
                      fill
                      className="object-contain"
                      loading="eager"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Details */}
            <div className="space-y-4 sm:space-y-6">
              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-4 sm:p-6">
                <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-3">
                  {product.name}
                </h1>
                <div className="flex items-center gap-3 sm:gap-4 mb-4">
                  {product.price ? (
                    <span className="text-lg sm:text-xl font-bold text-yellow-400">
                      {formatPriceInFarsi(product.price)} تومان
                    </span>
                  ) : (
                    <span className="text-base sm:text-lg font-medium text-gray-400">
                      قیمت اعلام نشده
                    </span>
                  )}
                </div>
              </div>

              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-4 sm:p-6">
                <h2 className="text-base sm:text-lg font-semibold text-white mb-2">توضیحات</h2>
                <p className="text-gray-300 text-sm sm:text-base leading-relaxed text-right" dir="rtl">
                  {product.description}
                </p>
              </div>

              {product.features && product.features.length > 0 && (
                <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-4 sm:p-6">
                  <h2 className="text-base sm:text-lg font-semibold text-white mb-2">ویژگی‌ها</h2>
                  <ul className="space-y-1" dir="rtl">
                    {product.features.map((feature, index) => (
                      <li key={index} className="flex items-center text-gray-300 text-sm">
                        <span className="w-1.5 h-1.5 bg-yellow-400 rounded-full ml-2 flex-shrink-0"></span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Action Buttons */}
              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-4 sm:p-6 space-y-3">
                <a
                  href={`https://wa.me/989196075854?text=سلام، من علاقه‌مند به سفارش ${encodeURIComponent(product.name)} هستم${product.price ? ` - ${encodeURIComponent(`${formatPriceInFarsi(product.price)} تومان`)}` : ""}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`block w-full py-3 px-4 rounded-lg font-semibold text-sm sm:text-base transition-all duration-200 shadow-lg touch-target text-center ${product.inStock
                    ? 'bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-gray-900 hover:shadow-xl'
                    : 'bg-gray-600/50 text-gray-400 cursor-not-allowed backdrop-blur-sm pointer-events-none'
                    }`}
                >
                  {product.inStock ? 'سفارش در واتس‌اپ' : 'ناموجود'}
                </a>
              </div>
            </div>
          </div>

          {/* Virtual Pantam Link */}
          <div className="mt-8 sm:mt-12 max-w-md mx-auto px-2 sm:px-0">
              <div className="bg-white/5 backdrop-blur-md border border-yellow-500/20 rounded-xl p-4">
                <h3 className="text-base font-semibold text-white mb-2">
                  امتحان پنتام مجازی
                </h3>
                <p className="text-gray-300 text-xs mb-2">
                  این گام هندپن را در ساز مجازی ما تجربه کنید (به زودی)
                </p>
                <Link
                  href="/virtual-pantam"
                  className="text-yellow-400 hover:text-yellow-300 text-xs font-medium transition-colors duration-200"
                >
                  اجرای پنتام مجازی →
                </Link>
              </div>
            </div>
        </div>
      </div>
    </div>
  );
}
