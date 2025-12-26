import React, { useState } from "react";
import "./About.css";

const Certificate = () => {
 
  const images = import.meta.glob("/src/assets/images/*.webp", {
    eager: true,
    import: "default",
  });

  const imageList = Object.values(images);
  const [selectedImg, setSelectedImg] = useState(null);

  if (!imageList.length) return null;

  return (
    <>
      <section className="about-card-section">
        <h2 className="about-section-heading">Certificates</h2>

        <div className="grid-container-fade-in-glass-box">
          <div className="certificate-marquee">
            {[...imageList, ...imageList].map((img, idx) => (
              <img
                key={idx}
                src={img}
                alt={`Certificate ${idx + 1}`}
                className="certificate-thumb"
                loading="lazy"
                onClick={() => setSelectedImg(img)}
              />
            ))}
          </div>
        </div>
      </section>

      {selectedImg && (
        <div
          className="certificate-modal"
          onClick={() => setSelectedImg(null)}
        >
          <div
            className="certificate-modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="certificate-close-btn"
              onClick={() => setSelectedImg(null)}
            >
              ✕
            </button>

            <img src={selectedImg} alt="Certificate Preview"  />
          </div>
        </div>
      )}
    </>
  );
};

export default Certificate;
