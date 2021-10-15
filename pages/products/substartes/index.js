import Layout from "../../../src/layout";
import Social from "../../../src/components/Social";
import client from "../../../src/utils/apollo-client";
import { getTranslationIfExist } from "../../../src/utils/miscellaneous";
import { GET_PRODUCTS_CATEGORIES } from "../../../src/queries";
import ProductCategories from "../../../src/components/ProductCategories";
import GrowingTips from "../../../src/components/GrowingTips";
import { slugs } from "../../../src/utils/slugs";
import HeaderImage from "../../../src/components/Images/HeaderImage";
import { isEmpty } from "lodash";
import FullWithFrame from "../../../src/layout/views/full-width-frame";
// import { imageOptions } from "../../../src/utils/page-options";

export default function Products({ data }) {
  if (isEmpty(data)) {
    return <div>No data recaived</div>;
  }

  const __page = getTranslationIfExist(data?.page);

  return (
    <Layout data={data}>
      <HeaderImage
        title={__page?.title}
        image={data?.page?.acfFeaturedImage}
        // size={imageOptions.header.size}
      />
      <FullWithFrame maxWidth={"max-w-screen-xl"}>
        {/* <section className="w-full"> */}
        <ProductCategories data={data} columns={2} />
        {/* </section> */}
      </FullWithFrame>
      <Social removeLRPadding={true} />

      <GrowingTips
        categoriesToShow={data?.page?.acfCategoriesToShow?.categories}
        data={data.growingTips}
        showFeatured={false}
        slidesToShow={5}
      />
      {/* <LatestNews data={data.news} showFeatured={false} slidesToShow={5} /> */}
    </Layout>
  );
}

export async function getStaticProps({ locale }) {
  const { data, errors } = await client.query({
    query: GET_PRODUCTS_CATEGORIES,
    variables: {
      uri: `/${slugs.products.parrent}/${slugs.products.children.naSubstrates.slug}/`,
      contentLanguage: locale.toUpperCase(),
      filterByLanguage: locale.toUpperCase(),
      menuLanguage: locale.toUpperCase(),
    },
  });

  const defaultProps = {
    props: {
      data: data || {},
    },
    revalidate: 1,
  };

  return defaultProps;
}
