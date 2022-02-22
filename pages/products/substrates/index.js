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
import Button from "../../../src/components/Button";
// import { imageOptions } from "../../../src/utils/page-options";

export default function Products({ data }) {
  if (isEmpty(data)) {
    return <div>No data recaived</div>;
  }

  const __page = getTranslationIfExist(data?.page);

  return (
    <Layout data={data}>
      <HeaderImage title={__page?.title} image={data?.page?.acfFeaturedImage} />
      <FullWithFrame maxWidth={"max-w-screen-xl"}>
        <ProductCategories data={data} columns={2}>
          <div
            className={"border lg:col-start-1 lg:col-end-3 -mt-5 mb-10 bg-"}
            style={{
              backgroundImage: "url(/chemical-bg.svg)",
              backgroundPosition: "center",
              backgroundSize: "cover",
              backgroundRepeat: "no-repeat",
            }}
          >
            <div className="flex flex-col items-center justify-center h-full text-center font-bold text-xl p-10">
              <p>See the available substrate materials and additive options</p>
              <span
                style={{ height: "4px" }}
                className="w-14 bg-na-green-dark rounded-full mt-6 mb-1"
              />
              <Button
                href={`/products/${slugs.products.children.naSubstrates.slug}/${slugs.products.children.naSubstrates.materialsAdditiveOptions.slug}`}
                classNames="mt-6 mb-1"
              >
                View options
              </Button>
            </div>
          </div>
        </ProductCategories>
      </FullWithFrame>
      <Social removeLRPadding={true} />

      <GrowingTips
        categoriesToShow={data?.page?.acfCategoriesToShow?.categories}
        data={data.growingTips}
        showFeatured={false}
        slidesToShow={5}
      />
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
    revalidate: 60,
  };

  return defaultProps;
}
