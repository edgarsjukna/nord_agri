import { isEmpty } from "lodash";
import { getTranslationIfExist } from "../../utils/miscellaneous";
import HeaderImage from "../../components/Images/HeaderImage";
import SimpleImage from "../../components/Images/SimpleImage";
import GrowingTips from "../../components/GrowingTips";
import Social from "../../components/Social";
import FullWithFrame from "./full-width-frame";
import { sanitize } from "../../utils/sanitize";
import { shrinkTextLength } from "../../utils/miscellaneous";
import Button from "../../components/Button";
import { dictionary } from "../../translations";
import Date from "../../components/Date";
import cx from "classnames";
import { getImageBySize } from "../../utils/miscellaneous";
// import Image from 'next/image'
// import { imageOptions } from "../../utils/page-options";

export default function Blog({ page, news, growingTips, parentSlug }) {
  if (isEmpty(page) && isEmpty(news)) {
    console.error("No data received in Blog View");
    return null;
  }

  // translate page
  const __page = getTranslationIfExist(page);

  return (
    <>
      <HeaderImage
        title={__page?.title}
        image={page?.acfFeaturedImage}
        // size={imageOptions.header.size}MaxWithFramme>
      />

      <FullWithFrame maxWidth={"max-w-screen-xl"}>
        {/* <section className="grid gap-8 grid-cols-1 mb-8 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-5"> */}
        {news?.edges.map(({ node }, index) => (
          <div
            className={cx(
              news?.edges.length !== index + 1 && "border-b",
              "mb-14 pb-14"
            )}
          >
            <h2 className="text-3xl font-semibold">{node?.title}</h2>
            <Date date={node?.date} classnames="text-sm mt-3 mb-5" />
            <div className="flex flex-col lg:flex-row">
              <div className="w-full lg:w-4/12">
                <SimpleImage
                  src={getImageBySize(node?.acfFeaturedImage, "large")}
                  alt={node?.title}
                  width="600"
                  height="400"
                />
              </div>
              <div className="w-full lg:w-8/12 flex flex-col mt-6 lg:mt-0 lg:ml-8">
                <div className="h-full">
                  {shrinkTextLength(sanitize(node?.content), 400)}
                </div>

                <div className="flex justify-start">
                  <Button
                    classNames="w-full mb-0 mx-0"
                    href={`news/${node?.slug}`}
                  >
                    {dictionary?.readMore?.en}
                  </Button>
                </div>
              </div>
            </div>
          </div>
          // <ImageCard
          //   classes={""}
          //   key={node.id}
          //   id={node.id}
          //   title={node?.title}
          //   titleTextSize={"md"}
          //   titleLength={60}
          //   date={node?.date}
          //   // image={node?.acfFeaturedImage?.featuredImage?.sourceUrl}
          //   image={node?.acfFeaturedImage}
          //   // size={"medium"}
          //   parentSlug={parentSlug}
          //   slug={node?.slug}
          // />
        ))}
        {/* </section> */}
      </FullWithFrame>

      <Social />

      <GrowingTips data={growingTips} showFeatured={false} slidesToShow={5} />
    </>
  );
}
