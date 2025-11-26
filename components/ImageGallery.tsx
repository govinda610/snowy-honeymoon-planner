import React, { useState } from 'react';
import { ImageAsset } from '../types';
import ImageWithFallback from './ImageWithFallback';

interface ImageGalleryProps {
  images: ImageAsset[];
}

export default function ImageGallery({ images }: ImageGalleryProps) {
  const [selectedImage, setSelectedImage] = useState<number>(0);

  if (!images || images.length === 0) return null;

  return (
    <div className="space-y-4">
      <div className="relative aspect-video w-full overflow-hidden rounded-xl shadow-2xl group bg-gray-200">
        <ImageWithFallback 
          src={images[selectedImage].filename} 
          alt={images[selectedImage].title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-6 pt-12">
          <p className="text-white font-medium text-lg">{images[selectedImage].title}</p>
        </div>
      </div>

      <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-hide">
        {images.map((img, idx) => (
          <button
            key={idx}
            onClick={() => setSelectedImage(idx)}
            className={`relative flex-shrink-0 w-24 h-16 rounded-lg overflow-hidden border-2 transition-all duration-300 ${
              selectedImage === idx 
                ? 'border-indigo-500 scale-105 shadow-md' 
                : 'border-transparent opacity-70 hover:opacity-100 hover:scale-105'
            }`}
          >
            <ImageWithFallback 
              src={img.filename} 
              alt={img.title}
              className="w-full h-full object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  );
}