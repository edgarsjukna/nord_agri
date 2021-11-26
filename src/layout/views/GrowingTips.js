import { isEmpty } from "lodash";
import { getTranslationIfExist } from "../../utils/miscellaneous";
import HeaderImage from "../../components/Images/HeaderImage";
import ImageCard from "../../components/Images/ImageCard";
import LatestNews from "../../components/LatestNews";
import Social from "../../components/Social";
import ToggleButton from "../../components/Buttons/toggle-button";
import FullWithFrame from "../views/full-width-frame";
import Loading from "../../components/Loading/index";

export default function Blog({
  page,
  news,
  growingTips,
  categories,
  handleFilterCategories,
  loading,
}) {
  if (isEmpty(page) && isEmpty(news)) {
    console.error("No data received in Blog View");
    return null;
  }

  // translate page
  const __page = getTranslationIfExist(page);

  // console.log(2106210856, page?.acfFeaturedImage);

  return (
    <>
      <HeaderImage title={__page?.title} image={page?.acfFeaturedImage} />
      <FullWithFrame>
        <div className={"flex flex-col lg:flex-row"}>
          <section
            // className={`relative transition-opacity duration-200 bg-opacity-100 w-full lg:w-4/5 flex flex-wrap order-2 lg:order-1`}
            className={`relative lg:w-4/5 grid gap-8 grid-cols-1 mb-8 md:grid-cols-2 xl:grid-cols-3 order-2 lg:order-1`}
          >
            {!loading && !isEmpty(growingTips?.edges) ? (
              growingTips?.edges.map(({ node }) => (
                <>
                  <ImageCard
                    key={node.id}
                    // classes={"w-full md:w-1/2 xl:w-1/3"}
                    title={node?.title}
                    titleTextSize={"sm"}
                    titleLength={60}
                    // date={node?.date}
                    paragraph={node?.acfGrowingTipsParagraph?.paragraph}
                    image={node?.acfFeaturedImage}
                    uri={node?.uri}
                    slug={node?.slug}
                  />
                </>
              ))
            ) : (
              <div className="absolute flex items-center w-full h-full">
                <Loading visible showSpinner classes="mx-auto text-center" />
              </div>
            )}
          </section>
          <aside className="flex w-full lg:w-1/5 order-1 lg:order-2 pb-8">
            <div className="flex m-auto lg:m-0 flex-col mb-8 lg:ml-8">
              <h2 className="text-2xl text-center lg:text-left mb-8 lg:mb-5 -mt-2">
                Filter By Categories
              </h2>
              <ul className="flex flex-wrap flex-row lg:flex-col justify-center lg:justify-start">
                {categories?.nodes.map(
                  (category) =>
                    category?.name !== "Uncategorized" &&
                    category?.count && (
                      <li
                        key={category?.id}
                        className="block bg-transparent border-none"
                      >
                        <ToggleButton
                          value={category?.name}
                          count={category?.count}
                          handleFilterCategories={handleFilterCategories}
                        />
                      </li>
                    )
                )}
              </ul>
            </div>
          </aside>
        </div>
      </FullWithFrame>
      <Social />
      <LatestNews data={news} showFeatured={false} slidesToShow={5} />
    </>
  );
}
