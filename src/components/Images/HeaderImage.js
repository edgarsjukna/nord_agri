import cx from "classnames";
import Image from "next/image";
import { isEmpty } from "lodash";
import Date from "../../components/Date";
import { getImageBySize, shrinkTextLength } from "../../utils/miscellaneous";

export default function HeaderImage({ title, image, date, paragraph }) {
  if (isEmpty(image)) {
    return <div className="bg-red-400 text-white">No featured image found</div>;
  }

  return (
    <section className={"h-96 relative bg-na-gray-dark"}>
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
        <h1
          className={cx(
            title.length < 20
              ? "text-5xl"
              : title.length < 40
              ? "text-4xl"
              : "text-3xl",
            "font-semibold leading-snug text-white pb-6"
          )}
        >
          {shrinkTextLength(title, 80)}
        </h1>
        {paragraph ? (
          <p className="text-white text-sm pb-6">{paragraph}</p>
        ) : date ? (
          <Date date={date} classnames="text-white text-sm pb-6" />
        ) : null}
      </div>
    </section>
  );
}
