import Layout from "../src/layout";
import ContactView from "../src/layout/views/Contacts";
import client from "../src/utils/apollo-client";
import { GET_PAGE } from "../src/queries";

export default function About({ data }) {
  return (
    <Layout data={data}>
      <ContactView page={data.page} growingTips={data.growingTips} />
    </Layout>
  );
}

export async function getStaticProps({ locale }) {
  const { data, errors } = await client.query({
    query: GET_PAGE,
    variables: {
      uri: "/contacts/",
      contentLanguage: locale.toUpperCase(),
      menuLanguage: locale.toUpperCase(),
    },
  });

  const defaultProps = {
    props: {
      data: data || {},
    },
    revalidate: 60
  };

  return defaultProps;
}
