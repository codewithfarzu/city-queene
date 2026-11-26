'use client';

import styles from './ProductCards.module.css';

import type { Product } from '../../../types/product';
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart } from 'lucide-react'

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";


const ProductCard = ({ product }: { product: Product }) => {

  const [wishlisted, setWishlisted] = useState(false);

  const [selectedColor, setSelectedColor] = useState(0);

  const activePlaceholders = product.colors.length > 0 ? product.colors[selectedColor].placeholder : product.placeholderColors;

  const activeImages = product.colors.length > 0 ? product.colors[selectedColor].images : product.images;

  // const totalSlides = product.images.length > 0 ? product.images.length : product.placeholderColors.length;

  const totalSlides = activeImages.length > 0 ? activeImages.length : 1;   // Swatches color activation

  const toggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    setWishlisted(!wishlisted);
  };

  return (
    <div className={styles.card}>
      <div className={styles.imageBox}>
        <Swiper modules={[Pagination, Navigation]} slidesPerView={1} loop={totalSlides > 1} pagination={{ clickable: true }} navigation={totalSlides > 1} className={styles.productSlider}>
          {activeImages.length > 0 ? (
            activeImages.map((image, index) => (
              <SwiperSlide key={index}>
                <Image src={image} alt={`${product.name} - ${index + 1}`} fill className={styles.image} />
              </SwiperSlide>
            ))
          ) : (
            product.placeholderColors.map((color, index) => (
              <SwiperSlide key={index}>
                <div
                  className={styles.placeholder}
                  style={{ backgroundColor: activePlaceholders as string }}
                />
              </SwiperSlide>
            ))
          )}
        </Swiper>

        {/* wishlist Button */}
        <button
          className={`${styles.wishlistBtn} ${wishlisted ? styles.wishlisted : ""}`}
          onClick={toggleWishlist}
          aria-label="Add to wishlist"
        >
          <Heart size={18} strokeWidth={1.5} />
        </button>
      </div>

      {/* Product Info Section */}
      <div className={styles.info}>
        <h3 className={styles.name}>{product.name}</h3>
        <p className={styles.price}>{product.price}</p>

        {/* color swatches */}
        {
          product.colors.length > 0 && (
            <div className={`${styles.swatches} `}>
              {product.colors.map((color, index) => (
                <button key={index} className={`${styles.swatch} ${index === selectedColor ? styles.swatchActive : ''}`}
                  style={{ background: color.hex }} onClick={() => setSelectedColor(index)} aria-label={color.name} title={color.name}
                />
              ))}
            </div>
          )
        }
        <Link href={product.href} className={styles.shopBtn}>Shop Now</Link>
      </div>

    </div>
  );
}

export default ProductCard;
