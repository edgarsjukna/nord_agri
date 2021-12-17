import { useState } from "react";
import Image from "next/image";
import cx from "classnames";

export default function SimpleImage({ src, alt, width, height }) {
  // image loading
  const [loaded, setLoaded] = useState(false);
  const handleLoad = () => setLoaded(true);

  return (
    <div className="bg-na-gray-light overflow-hidden">
      <div
        className={cx(
          !loaded ? "opacity-0" : "opacity-100",
          "transition-opacity duration-150"
        )}
      >
        <Image
          onLoad={handleLoad}
          priority
          src={src}
          alt={alt}
          layout="responsive"
          objectFit="cover"
          width={width}
          height={height}
          quality={60}
        />
      </div>
    </div>
  );
}
