import { useEffect, useState } from "react";
import client from "../src/utils/apollo-client";
import {
  GET_SEARCH_PAGE,
  GET_SEARCH_RESULTS_WITH_TOTALS,
} from "../src/queries";
import Layout from "../src/layout";
import HeaderImage from "../src/components/Images/HeaderImage";
import SearchBox from "../src/components/Search/search-box";
import { isEmpty } from "lodash";
import { getTranslationIfExist } from "../src/utils/miscellaneous";
import { useLazyQuery } from "@apollo/client";
import Loading from "../src/components/Loading";
import ErrorMessage from "../src/components/ErrorMessage";
import ResultInfo from "../src/components/Search/result-info";
import Router from "next/router";
import FullWithFrame from "../src/layout/views/full-width-frame";
import ResultBlock from "../src/components/Search/result-block";
// import { sanitize } from "../src/utils/sanitize";
// import shrinkTextLength from "../src/utils/miscellaneous";
// import Link from "next/link";
// import { imageOptions } from "../src/utils/page-options";
// import SimpleImage from "../src/components/Images/SimpleImage";

export default function Search({ data }) {
  // console.log("queryResult >>>", queryResult);

  const { page } = data || {};
  const searchQueryString = process.browser ? Router?.query?.s : "";
  const [searchQuery, setSearchQuery] = useState(searchQueryString);
  const [searchError, setSearchError] = useState("");
  const [queryResultCategory, setQueryResultCategory] = useState([]);
  const [queryResult, setQueryResult] = useState([]);
  const [showResultInfo, setShowResultInfo] = useState(false);

  // const size = imageOptions.variousImage.size;
  // const priority = imageOptions.variousImage.priority;

  // console.log(2107261423, queryResult);

  // rerender if get result
  useEffect(() => {
    setQueryResult(queryResult);
  }, [queryResult]);

  // fetch if values has recived from search input in header
  useEffect(() => {
    if (searchQueryString) {
      setSearchQuery(searchQueryString);
      fetchPosts({
        variables: {
          first: 9,
          after: null,
          query: searchQuery,
        },
      });
    }
  }, [searchQueryString]);

  // Apollo Lazy Query data
  const [fetchPosts, { loading }] = useLazyQuery(
    GET_SEARCH_RESULTS_WITH_TOTALS,
    {
      notifyOnNetworkStatusChange: true,
      onCompleted: (data) => {
        setQueryResultCategory(["Page", "Growing Tip", "News"]);
        setQueryResult([data?.pages, data?.growingTips, data?.news] ?? []);
        setShowResultInfo(true);
      },
      onError: (error) => {
        setSearchError(error?.graphQLErrors ?? "");
      },
    }
  );

  // Handle Search Submit
  const handleSearchFromSubmit = (event) => {
    event.preventDefault();
    Router.push(`/search?s=${searchQuery}`);
    setShowResultInfo(false);
    if (isEmpty(searchQuery)) {
      setSearchError("Please enter text to search");
      setQueryResult([]);
      return null;
    }
    setSearchError("");
    fetchPosts({
      variables: {
        first: 9,
        after: null,
        query: searchQuery,
      },
    });
  };

  // get search result
  const totalPostResultCount = () => {
    let count = 0;
    queryResult.map((item) => {
      count = count + item?.pageInfo?.offsetPagination?.total;
    });
    return count;
  };

  // Check if page data exist
  if (isEmpty(page)) {
    return null;
  }
  // Translate if exist translations
  const __page = getTranslationIfExist(page);

  return (
    <Layout data={data}>
      <HeaderImage
        title={__page?.title}
        image={page?.acfFeaturedImage}
        // size={imageOptions.header.size}
      />
      {/* <FullWithFrame> */}
      <FullWithFrame maxWidth={"max-w-screen-xl"}>
        <SearchBox
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          handleSearchFromSubmit={handleSearchFromSubmit}
        />
        {/* </FullWithFrame> */}
        <div className="h-32 flex flex-col items-center justify-center">
          {showResultInfo && !loading && (
            <ResultInfo
              showResultInfo={showResultInfo}
              totalPostResultCount={totalPostResultCount()}
            />
          )}
          {searchError && (
            <ErrorMessage text={searchError} classes={"mx-auto text-center"} />
          )}
          {loading && (
            <Loading
              visible={loading}
              showSpinner
              classes="mx-auto text-center"
            />
          )}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {queryResult &&
            queryResult.map((result, index) =>
              result?.edges?.map(({ node }) => (
                <>
                  <ResultBlock
                    key={node?.id}
                    title={node?.title}
                    categoryName={queryResultCategory[index]}
                    content={node?.content}
                    uri={node?.uri}
                    images={node?.acfFeaturedImage}
                    isProduct={node?.acfIsProduct?.isProduct}
                  />
                </>
              ))
            )}
        </div>
      </FullWithFrame>
    </Layout>
  );
}

export async function getStaticProps({ locale }) {
  const { data, errors } = await client.query({
    query: GET_SEARCH_PAGE,
    variables: {
      uri: "/search",
      contentLanguage: locale.toUpperCase(),
      filterByLanguage: locale.toUpperCase(),
      menuLanguage: locale.toUpperCase(),
    },
  });

  const defaultProps = {
    props: {
      data: { ...data, slug: "search" },
    },
    revalidate: 60,
  };

  return defaultProps;
}
