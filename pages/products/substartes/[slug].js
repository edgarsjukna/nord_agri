import { useRouter } from "next/router";
import Layout from "../../../src/layout";
import client from "../../../src/utils/apollo-client";
import { GET_PRODCTS } from "../../../src/queries";
import { slugs } from "../../../src/utils/slugs";
import Products from "../../../src/layout/views/Products";

export default function Post({ data }) {
  const router = useRouter();

  if (router.isFallback && !data) {
    return null;
  }

  // console.log(2106101444, data)

  return (
    <Layout data={data}>
      <Products
        page={data.page}
        products={data.products}
        news={data.news}
        growingTips={data.growingTips}
        categoriesToShow={data?.page?.acfCategoriesToShow?.categories}
      />
    </Layout>
  );
}

// Fetching the article data from WordPress and GraphQL via getStaticProps() ***

export async function getStaticProps({ params, locale }) {
  // console.log(2106011034, params?.slug);

  const { data, errors } = await client.query({
    query: GET_PRODCTS,
    variables: {
      uri:
        `${slugs.products.parrent}/${slugs.products.children.naSubstrates.slug}/${params?.slug}` ??
        "/",
      contentLanguage: locale.toUpperCase(),
      menuLanguage: locale.toUpperCase(),
    },
  });

  const defaultProps = {
    props: {
      data: data || {},
    },
    revalidate: 60,
  };

  // console.log(2106092215, defaultProps)

  return defaultProps;
}

// Finding the right article with getStaticPaths() ***

export async function getStaticPaths() {
  const { data } = await client.query({
    query: GET_PRODCTS,
  });

  // console.log(2106092200, data?.products?.children?.nodes)

  return {
    paths:
      data?.products?.children?.nodes.map(
        ({ slug }) =>
          `/${slugs.products.parrent}/${slugs.products.children.naHobby.slug}/${slug}`
      ) || [],
    fallback: true,
  };
}

// /${slugs.products.parrent}/${slugs.products.children.naHobby.slug}/`
