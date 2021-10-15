import { isEmpty } from "lodash";
import { getTranslationIfExist } from "../../utils/miscellaneous";
import HeaderImage from "../../components/Images/HeaderImage";
import ImageCard from "../../components/Images/ImageCard";
import GrowingTips from "../../components/GrowingTips";
import Social from "../../components/Social";
import FullWithFrame from "./full-width-frame";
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

      <FullWithFrame>
        <section className="grid gap-8 grid-cols-1 mb-8 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-5">
          {news?.edges.map(({ node }) => (
            <ImageCard
              classes={""}
              key={node.id}
              id={node.id}
              title={node?.title}
              titleTextSize={"md"}
              titleLength={60}
              date={node?.date}
              // image={node?.acfFeaturedImage?.featuredImage?.sourceUrl}
              image={node?.acfFeaturedImage}
              // size={"medium"}
              parentSlug={parentSlug}
              slug={node?.slug}
            />
          ))}
        </section>
      </FullWithFrame>

      <Social />

      <GrowingTips data={growingTips} showFeatured={false} slidesToShow={5} />
    </>
  );
}
