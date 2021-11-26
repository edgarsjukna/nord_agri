import Link from "next/link";
import Image from "next/image";
import {
  getImageBySize,
  getTranslationIfExist,
} from "../../utils/miscellaneous";
import { isEmpty } from "lodash";
import { imageOptions } from "../../utils/page-options";
import cx from "classnames";

export default function ProductCategory({
  data,
  paragraph,
  className,
  customSlug,
}) {
  if (isEmpty(data)) {
    return <div>no data in ProductCategory Component</div>;
  }

  const size = imageOptions.productsCategory.size;

  const _data = getTranslationIfExist(data);
  // my-6 lg:m-4 xl:m-6
  return (
    // px-0 lg:px-4 xl:px-6 py-4 xl:py-5
    // w-full
    <div className={cx(className, "w-full")}>
      <Link href={customSlug ? customSlug : data?.uri}>
        <a className="flex flex-col border bg-white duration-300 ease-in-out transform lg:hover:scale-105 ">
          {/* shadow-lg lg:hover:shadow-2xl */}
          <div className="relative flex">
            <Image
              // className="opacity-75"
              src={getImageBySize(data?.acfFeaturedImage, size)}
              alt={_data.title}
              objectFit="cover"
              width={850}
              height={400}
              priority
            />
            {/* <div className={"bg-black opacity-20 absolute w-full h-full bottom-0"} /> */}
          </div>
          <div
            className={cx(
              paragraph ? "h-24" : "h-16",
              "flex justify-between items-center py-2 px-6"
            )}
          >
            <div>
              <h2 className="flex-1 leading-tight text-lg md:text-base xl:text-lg font-semibold mr-2">
                {_data.title}
              </h2>
              {paragraph && _data?.acfParagraph?.paragraph && (
                <p className="text-sm">{_data?.acfParagraph?.paragraph}</p>
              )}
            </div>
            <Image
              className="flex-shrink-0"
              src="/arrow-right.svg"
              height={35}
              width={35}
            />
          </div>
        </a>
      </Link>
    </div>
  );
}
