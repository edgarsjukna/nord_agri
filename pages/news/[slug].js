import { useRouter } from "next/router";
import Layout from "../../src/layout";
import PostView from "../../src/layout/views/Post";
import client from "../../src/utils/apollo-client";
import { GET_NEWS_SLUGS, GET_NEWS_ARTICLE } from "../../src/queries";
import { isEmpty } from "lodash";
// import { slugs } from "../../src/utils/slugs";

export default function Post({ data }) {
  const router = useRouter();

  if (router.isFallback && !data) {
    return null;
  }

  return (
    <Layout data={data}>
      <PostView post={data.post} news={data.news} />
    </Layout>
  );
}

// Fetching the article data from WordPress and GraphQL via getStaticProps() ***

export async function getStaticProps({ params, locale }) {
  // console.log(2106011034, params)

  const { data, errors } = await client.query({
    query: GET_NEWS_ARTICLE,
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
    query: GET_NEWS_SLUGS,
  });

  const pathsData = [];

  data?.news?.nodes &&
    data?.news?.nodes.map((post) => {
      if (!isEmpty(post?.slug)) {
        console.log(post?.slug);
        pathsData.push({ params: { slug: post?.slug } });
      }
    });

  return {
    paths: pathsData,
    // paths: data?.posts?.edges.map(({ node }) => `/${slugs.news.slug}/${node.slug}`) || [],
    fallback: true,
  };
}
