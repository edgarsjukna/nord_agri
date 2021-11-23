import Layout from "../../src/layout";
import NewsView from "../../src/layout/views/News";
import client from "../../src/utils/apollo-client";
import { GET_NEWS } from "../../src/queries";
import { slugs } from "../../src/utils/slugs";

export default function News({ data }) {
  return (
    <Layout data={data}>
      <NewsView
        page={data?.page}
        news={data?.news}
        growingTips={data?.growingTips}
        parentSlug={slugs.news.slug}
      />
    </Layout>
  );
}

export async function getStaticProps({ locale }) {
  const { data, errors } = await client.query({
    query: GET_NEWS,
    variables: {
      uri: `/${slugs.news.slug}/`,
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
