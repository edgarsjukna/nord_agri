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
            heading={data?.page?.acf?.heading}
            text={data?.page?.acf?.text}
            imageUrl={"/chemical-bg.svg"}
          />
        </ProductCategories>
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
