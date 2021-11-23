import Layout from "../../src/layout";
import client from "../../src/utils/apollo-client";
import Social from "../../src/components/Social";
import ProductCategory from "../../src/components/Images/ProductCategory";
import GrowingTips from "../../src/components/GrowingTips";
import HeaderImage from "../../src/components/Images/HeaderImage";
import { getTranslationIfExist } from "../../src/utils/miscellaneous";
import { GET_PRODUCTS_CATEGORIES } from "../../src/queries";
import { slugs } from "../../src/utils/slugs";
import { isEmpty } from "lodash";
import cx from "classnames";
// import { imageOptions } from "../../src/utils/page-options";
import FullWithFrame from "../../src/layout/views/full-width-frame";
import ProductCategories from "../../src/components/ProductCategories";
import CategoryTextBlock from "../../src/components/Images/CategoryTextBlock";

export default function Products({ data }) {
  if (isEmpty(data)) {
    return <div>No data recaived</div>;
  }

  const pageChildrens =
    !isEmpty(data?.pageChildrens?.children) &&
    data?.pageChildrens?.children?.nodes;
  const __page = getTranslationIfExist(data?.page);

  return (
    <Layout data={data}>
      <HeaderImage
        title={__page?.title}
        image={data?.page?.acfFeaturedImage}
        // size={imageOptions.header.size}
      />
      <FullWithFrame maxWidth={"max-w-screen-xl"}>
        <ProductCategories data={data} columns={2} hideTextBlock>
          <CategoryTextBlock
            heading={"In Peat We Trust"}
            text={
              "Primis ullamcorper bibendum a dictum semper natoque scelerisque taciti eros cursus."
            }
            imageUrl={"/chemical-bg.svg"}
          />
        </ProductCategories>
        {/* <section className="flex flex-col lg:flex-row gap-12 pt-6 pb-10">
          {pageChildrens &&
            pageChildrens.map((children, index) => (
              <ProductCategory
                data={children}
                key={children?.id}
                className={cx(
                  !index && "pl-0 md:pl-0 lg:pl-0 xl:pl-0",
                  index === pageChildrens.length - 1 &&
                    "pr-0 md:pr-0 lg:pr-0 xl:pr-0"
                )}
              />
            ))}
        </section> */}
      </FullWithFrame>
      <Social />
      <GrowingTips
        categoriesToShow={data?.page?.acfCategoriesToShow?.categories}
        data={data?.growingTips}
        showFeatured={false}
        slidesToShow={5}
      />
      {/* <LatestNews data={data.news} showFeatured={false} slidesToShow={3} /> */}
    </Layout>
  );
}

export async function getStaticProps({ locale }) {
  const { data, errors } = await client.query({
    query: GET_PRODUCTS_CATEGORIES,
    variables: {
      uri: `/${slugs.products.parrent}`,
      contentLanguage: locale.toUpperCase(),
      filterByLanguage: locale.toUpperCase(),
      menuLanguage: locale.toUpperCase(),
    },
  });

  const defaultProps = {
    props: {
      data: data || {},
    },
    revalidate: 60,
  };

  return defaultProps;
}
