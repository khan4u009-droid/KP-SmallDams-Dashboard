import { useState, useEffect } from "react";

import dam1 from "../assets/dam1.jpg";
import dam2 from "../assets/dam2.jpg";
import dam3 from "../assets/dam3.jpg";
import dam4 from "../assets/dam4.jpg";

const images = [dam1, dam2, dam3, dam4];

export default function Hero() {
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      style={{
        position: "relative",
        height: "320px",
        borderRadius: "0px",
        marginTop: "15px",
        overflow: "hidden",
        marginBottom: "25px",
        backgroundImage: `url(${images[currentImage]})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        transition: "background-image 1s ease-in-out",
        boxShadow: "0 6px 20px rgba(0,0,0,0.2)",
      }}
    >
      {/* Dark Overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(rgba(0,70,120,0.65), rgba(0,120,150,0.55))",
        }}
      />

      {/* Content */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          color: "white",
          textAlign: "center",
          padding: "20px",
        }}
      >
        <h1
          style={{
            fontSize: "52px",
            margin: 0,
            fontWeight: "bold",
            textShadow: "2px 2px 6px rgba(0,0,0,0.4)",
          }}
        >
          Small Dams Digital Portal
        </h1>

        <p
          style={{
            fontSize: "22px",
            marginTop: "15px",
            maxWidth: "850px",
          }}
        >
          Interactive Mapping, Monitoring &amp; Decision Support System
          for Small Dams across Khyber Pakhtunkhwa.
        </p>
      </div>
    </div>
  );
}