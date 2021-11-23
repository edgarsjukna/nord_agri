// import Title from "../../components/Title";
// import cx from "classnames";
// import { useEffect, useState } from "react";
import Image from "next/image";
import { isEmpty } from "lodash";
import Date from "../../components/Date";
import { getImageBySize, shrinkTextLength } from "../../utils/miscellaneous";
// import { imageOptions } from "../../utils/page-options";

export default function HeaderImage({ title, image, date, paragraph }) {
  if (isEmpty(image)) {
    return <div className="bg-red-400 text-white">No featured image found</div>;
  }

  // const size = imageOptions.header.size;
  // const priority = imageOptions.header.priority;

  return (
    <section className={"h-96 relative bg-na-gray-dark"}>
      {/* <span className="absolute w-full h-full opacity-50 bg-black" />
      <img
        className="object-cover h-full w-full"
        src={getImageBySize(image, size)}
        alt={title}
      /> */}
      <Image
        src={getImageBySize(image, "1536x1536")}
        alt={title}
        layout="fill"
        objectFit="cover"
        quality="50"
        priority
      />
      <span className="absolute w-full h-full opacity-50 bg-black" />
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 max-w-screen-lg text-center flex flex-col items-center justify-center w-full h-64 px-8">
        <h1 className={"font-semibold leading-snug text-5xl text-white pb-6"}>
          {title}
        </h1>
        {/* <div className="mt-4 h-1 w-20 bg-white rounded-full"></div> */}
        {paragraph ? (
          <p className="text-white text-sm pb-6">{paragraph}</p>
        ) : date ? (
          <Date date={date} classnames="text-white text-sm pb-6" />
        ) : null}
      </div>
    </section>
  );
}
