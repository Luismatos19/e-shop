import type { Image } from "../types/Product";
import { useState } from "react";
import Button from "./ui/button";
interface Props {
  images: Image[];
}

export default function ImageGallery({ images }: Props) {
  const [selectedImg, setSelectedImg] = useState(images[0]);
  return (
    <div className="w-full lg:w-[800px] h-full">
      <div className="mb-4 rounded-xl overflow-hidden shadow-md bg-red-500">
        <img
          src={selectedImg.image_url}
          alt="Selected"
          className="w-full h-[700px] object-cover"
        />
      </div>
      <div className="flex  gap-2">
        {images.map((image, index) => (
          <Button
            key={index}
            onClick={() => setSelectedImg(image)}
            className="p-0!"
          >
            <img
              key={index}
              src={image.image_url}
              alt="Thumbnail"
              className="w-full h-[150px] object-cover hover:opacity-100"
            />
          </Button>
        ))}
      </div>
    </div>
  );
}
