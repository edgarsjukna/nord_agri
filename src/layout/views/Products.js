import { isEmpty } from "lodash";
import { sanitize } from "../../utils/sanitize";
import {
  getImageBySize,
  getTranslationIfExist,
} from "../../utils/miscellaneous";
import HeaderImage from "../../components/Images/HeaderImage";
import GrowingTips from "../../components/GrowingTips";
import H3Green from "../../components/Headings/H3Green";
import StickyList from "../../components/products/sticky-list";
import SectionHeading from "../../components/products/section-heading";
import { imageOptions } from "../../utils/page-options";
import SimpleImage from "../../components/Images/SimpleImage";
import FullWithFrame from "../views/full-width-frame";
import { Element } from "react-scroll";
import cx from "classnames";
import Social from "../../components/Social";

export default function Products({
  page,
  news,
  growingTips,
  products,
  categoriesToShow,
}) {
  if (isEmpty(page)) {
    return null;
  }
  const size = imageOptions.variousImage.size;
  const priority = imageOptions.variousImage.priority;
  const _page = getTranslationIfExist(page);

  return (
    <>
      <HeaderImage title={_page?.title} image={page?.acfFeaturedImage} />
      <FullWithFrame maxWidth={"max-w-screen-xl"}>
        <article className="text-base leading-relaxed">
          <div
            className="innerHtml"
            dangerouslySetInnerHTML={{
              __html: sanitize(_page?.content),
            }}
          />
          <div className={cx(_page?.content && "pt-2", "flex flex-row")}>
            <section className="w-flex lg:w-9/12">
              {products &&
                products?.children?.nodes.map((product, index) => (
                  <Element key={product?.id} name={product?.slug}>
                    <SectionHeading
                      headings={_page?.acfAddHeading}
                      index={index}
                    />

                    <H3Green
                      classNames={"mt-8 mb-6 md:mb-4"}
                      textSize={"text-lg md:text-base"}
                    >
                      {product?.title}
                    </H3Green>

                    <div
                      className={`pb-10 flex flex-col md:flex-row items-start`}
                    >
                      <div
                        className={`w-full md:w-7/12 ${
                          index % 2 ? "md:pl-8" : "md:pr-10"
                        }`}
                      >
                        <div
                          className="innerHtml products px-2 mt-2 text-sm leading-relaxed"
                          dangerouslySetInnerHTML={{
                            __html: sanitize(product?.content),
                          }}
                        />
                      </div>
                      <div
                        className={`w-full md:w-5/12 px-2 mt-2 mb-4 md:mb-0 order-first ${
                          index % 2 ? "md:order-first" : "md:order-last"
                        }`}
                      >
                        {!isEmpty(
                          getImageBySize(product?.acfFeaturedImage, size)
                        ) && (
                          <SimpleImage
                            src={getImageBySize(
                              product?.acfFeaturedImage,
                              size
                            )}
                            alt={product?.title}
                            priority={priority}
                            width="430"
                            height="300"
                          />
                        )}
                      </div>
                    </div>
                  </Element>
                ))}
            </section>
            <StickyList products={products} />
          </div>
        </article>
      </FullWithFrame>

      <Social />

      <GrowingTips
        categoriesToShow={categoriesToShow}
        data={growingTips}
        showFeatured={false}
        slidesToShow={5}
      />
    </>
  );
}
