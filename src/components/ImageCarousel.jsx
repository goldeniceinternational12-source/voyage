
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

function ImageCarousel({ images = [], title = "Destination" }) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!images.length) {
    return null;
  }

  const previousImage = () => {
    setActiveIndex((current) =>
      current === 0 ? images.length - 1 : current - 1
    );
  };

  const nextImage = () => {
    setActiveIndex((current) =>
      current === images.length - 1 ? 0 : current + 1
    );
  };

  return (
    <div className="image-carousel">
      <img
        src={images[activeIndex]}
        alt={`${title} gallery image ${activeIndex + 1}`}
        className="carousel-main-image"
      />

      {images.length > 1 && (
        <>
          <button
            className="carousel-control carousel-prev"
            onClick={previousImage}
            aria-label="Previous image"
          >
            <ChevronLeft size={25} />
          </button>

          <button
            className="carousel-control carousel-next"
            onClick={nextImage}
            aria-label="Next image"
          >
            <ChevronRight size={25} />
          </button>

          <div className="carousel-indicators">
            {images.map((image, index) => (
              <button
                key={`${image}-${index}`}
                onClick={() => setActiveIndex(index)}
                className={
                  activeIndex === index
                    ? "carousel-dot active"
                    : "carousel-dot"
                }
                aria-label={`Show image ${index + 1}`}
              />
            ))}
          </div>

          <span className="carousel-counter">
            {activeIndex + 1} / {images.length}
          </span>
        </>
      )}
    </div>
  );
}

export default ImageCarousel;
