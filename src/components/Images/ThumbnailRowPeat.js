import { useState } from "react";
import Image from "next/image";
import { isEmpty } from "lodash";
import Title from "../Title";
import { getImageBySize } from "../../utils/miscellaneous";
// import cx from "classnames";
import { imageOptions } from "../../utils/page-options";

export default function ThumbnailRowPeat({ title, slug, fractionSize, image }) {
  if (isEmpty(image)) {
    return <div className="bg-red-400 text-white">No featured image found</div>;
  }

  const size = imageOptions.rawPeat.size;
  // const priority = imageOptions.rawPeat.priority;

  const [loaded, setLoaded] = useState(false);
  const handleLoad = () => setLoaded(true);

  return (
    <div id={slug} className={"thumbnails relative w-full md:w-1/2"}>
      <div
        className={
          "bg-na-gray-light my-4 rounded-md overflow-hidden relative duration-300 ease-in-out transition-transform transform hover:scale-105"
        }
      >
        <div className={!loaded ? "opacity-0" : "opacity-100"}>
          <div className="absolute z-10 w-full h-2/3 bottom-0 opacity-70 bg-gradient-to-t from-black" />
          <div className="absolute z-20 w-full px-6 text-center uppercase bottom-8 left-1/2 transform -translate-x-1/2 ">
            <Title title={title} size={"md"} />
            <p
              className={
                "text-white lowercase leading-normal font-normal text-opacity-60"
              }
            >
              {fractionSize}
            </p>
          </div>
          <img
            className="object-cover h-72 w-full"
            onLoad={handleLoad}
            src={getImageBySize(image, size)}
            alt={title}
          />
          {/* <Image
            onLoad={handleLoad}
            src={getImageBySize(image, size)}
            alt={title}
            layout="responsive"
            objectFit="cover"
            width={600}
            height={300}
            priority
          /> */}
        </div>
      </div>
      <style jsx>
        {`
          .thumbnails:nth-child(odd) > div {
            margin-right: 1rem;
          }
          .thumbnails:nth-child(even) > div {
            margin-left: 1rem;
          }
          @media only screen and (max-width: 767px) {
            .thumbnails:nth-child(odd) > div {
              margin-right: 0;
            }
            .thumbnails:nth-child(even) > div {
              margin-left: 0;
            }
          }
        `}
      </style>
    </div>
  );
}
