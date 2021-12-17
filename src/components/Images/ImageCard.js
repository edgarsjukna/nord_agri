import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Title from "../Title";
import Date from "../Date";
import { getImageBySize } from "../../utils/miscellaneous";
import { imageOptions } from "../../utils/page-options";
import { shrinkTextLength } from "../../utils/miscellaneous";
import cx from "classnames";

export default function ImageCard({
  classes,
  title,
  titleLength,
  titleTextSize,
  paragraph,
  date,
  image,
  parentSlug,
  uri,
  slug,
  width,
  height,
  content,
  imageSize,
}) {
  // image loading
  const [loaded, setLoaded] = useState(false);
  const handleLoad = () => setLoaded(true);

  const size = imageSize ? imageSize : imageOptions.imageCard.size;
  // const priority = imageOptions.imageCard.priority;

  return (
    <div className={`${classes}`}>
      <Link href={uri ? uri : `/${parentSlug}/${slug}`} className="select-none">
        <a>
          {/* flex flex-col w-full shadow-lg rounded-md bg-white duration-300 ease-in-out transform lg:hover:scale-105 lg:hover:shadow-2xl */}
          <div
            className={cx(
              "bg-na-gray-light-2 relative overflow-hidden duration-300 ease-in-out transition-transform transform xl:hover:scale-105"
            )}
          >
            <div
              className={cx(
                loaded ? "opacity-100" : "opacity-0",
                "transition-opacity duration-150"
              )}
            >
              {/* <Image
                className={"absolue"}
                src={getImageBySize(image, size)}
                alt={title}
                width={width ? width : 630}
                height={height ? height : 400}
                onLoad={handleLoad}
              /> */}
              <Image
                className={"absolue"}
                src={getImageBySize(image, size)}
                alt={title}
                layout="responsive"
                objectFit="cover"
                width={width ? width : 630}
                height={height ? height : 400}
                priority
                onLoad={handleLoad}
              />
              <div
                className={cx(
                  loaded && "bg-gradient-to-t from-black opacity-50",
                  "absolute w-full h-full bottom-0"
                )}
              />
              {/* <div
                className={cx(
                  loaded && "bg-black opacity-20",
                  "absolute w-full h-full bottom-0"
                )}
              /> */}

              {/** TODO: remove parentSlug everywhere and pass uri */}
              <div className="absolute w-full text-center bottom-0 left-0 right-0 ">
                <Title
                  title={title}
                  size={titleTextSize}
                  titleLength={titleLength}
                />

                {paragraph ? (
                  <p className="text-white px-6 pt-3 pb-5 text-sm leading-snug">
                    {shrinkTextLength(paragraph, titleLength)}
                  </p>
                ) : (
                  <Date
                    date={date}
                    classnames={"text-white px-6 pt-3 pb-5 text-sm "}
                  />
                )}
              </div>
            </div>
          </div>
        </a>
      </Link>
    </div>
  );
}

// {content && (
//   <p className="text-white px-20 pb-6 pt-4 text-sm">
//     {paragraph}
//     {/* {shrinkTextLength(content, 160)} */}
//   </p>
// )}
