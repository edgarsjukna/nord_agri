import Layout from "../src/layout";
import PageView from "../src/layout/views/Page";
import client from "../src/utils/apollo-client";
import { GET_PAGE } from "../src/queries";

export default function Logistics({ data }) {
  return (
    <Layout data={data}>
      <PageView
        classnames={"privacy-policy"}
        page={data.page}
        growingTips={data.growingTips}
      />
    </Layout>
  );
}

export async function getStaticProps({ locale }) {
  const { data, errors } = await client.query({
    query: GET_PAGE,
    variables: {
      uri: "/terms-and-conditions/",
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

  return defaultProps;
}
