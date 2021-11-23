import { useEffect, useState } from "react";
import Layout from "../../src/layout";
import GrowingTipsView from "../../src/layout/views/GrowingTips";
import client from "../../src/utils/apollo-client";
import { GET_GROWING_TIPS, GET_GROWING_TIPS_FILTER } from "../../src/queries";
import { slugs } from "../../src/utils/slugs";
import { useLazyQuery } from "@apollo/client";
// import { isEmpty } from "lodash";
import { useRouter } from "next/router";

export default function Blog({ data }) {
  // const [filterCategories, setFilterCategories] = useState("one, two");

  const { locale, asPath } = useRouter();
  const [queryResult, setQueryResult] = useState(data?.growingTips);
  const [categoriesArr, setCategoriesArr] = useState([]);
  const [categoriesString, setCategoriesString] = useState("");

  // rerender if get result
  useEffect(() => {
    setQueryResult(queryResult);
  }, [queryResult, categoriesString]);

  // Apollo Lazy Query data
  const [fetchPosts, { loading }] = useLazyQuery(GET_GROWING_TIPS_FILTER, {
    notifyOnNetworkStatusChange: true,
    onCompleted: (data) => {
      setQueryResult(data?.growingTips ?? {});
    },
    onError: (error) => {
      setSearchError(error?.graphQLErrors ?? "");
    },
  });

  // Handling Filter
  const handleFilterCategories = (toggle, value) => {
    let catArr = categoriesArr;
    let catStr = "";

    // Check toggle
    if (toggle) {
      // add filter
      catArr.push(value);
    } else {
      // remove filter
      catArr.splice(catArr.indexOf(value), 1);
    }
    // Create string from array
    catStr = catArr.join();
    setCategoriesString(catStr);
    setCategoriesArr(catArr);

    fetchPosts({
      variables: {
        filterByLanguage: locale.toUpperCase(),
        categories: catStr,
      },
    });
  };

  return (
    <Layout data={data}>
      <GrowingTipsView
        type={"growingTips"}
        page={data?.page}
        news={data?.news}
        growingTips={queryResult}
        loading={loading}
        categories={data?.categories}
        tags={data?.tags}
        parentSlug={slugs.growingTips.slug}
        handleFilterCategories={handleFilterCategories}
      />
    </Layout>
  );
}

export async function getStaticProps({ locale }) {
  const { data, errors } = await client.query({
    query: GET_GROWING_TIPS,
    variables: {
      uri: `/${slugs.growingTips.slug}/`,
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
  // return handleRedirectsAndReturnData( defaultProps, data, errors, 'page' );
}
