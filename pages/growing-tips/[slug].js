import { useRouter } from "next/router";
import Layout from "../../src/layout";
import PostView from "../../src/layout/views/Post";
import client from "../../src/utils/apollo-client";
import {
  GET_GROWING_TIPS_SLUGS,
  GET_GROWING_TIP_ARTICLE,
} from "../../src/queries";
import { isEmpty } from "lodash";
// import { slugs } from "../../src/utils/slugs";

export default function Post({ data }) {
  const router = useRouter();

  console.log("21101514242110151424", data);

  if (router.isFallback && !data) {
    // TODO: learn Fallback & Blocking
    return null;
  }

  return (
    <Layout data={data}>
      <PostView post={data.post} growingTips={data.growingTips} />
    </Layout>
  );
}

// Fetching the article data from WordPress and GraphQL via getStaticProps() ***

export async function getStaticProps({ params, locale }) {
  const { data, errors } = await client.query({
    query: GET_GROWING_TIP_ARTICLE,
    variables: {
      id: params?.slug ?? "/",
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

// Finding the right article with getStaticPaths() ***

export async function getStaticPaths() {
  const { data } = await client.query({
    query: GET_GROWING_TIPS_SLUGS,
  });

  const pathsData = [];

  data?.growingTips?.nodes &&
    data?.growingTips?.nodes.map((post) => {
      if (!isEmpty(post?.slug)) {
        pathsData.push({ params: { slug: post?.slug } });
      }
    });

  return {
    paths: pathsData,
    // paths: data?.posts?.edges.map(({ node }) => `/${slugs.growingTips.slug}/${node.slug}`) || [],
    fallback: true,
  };
}
