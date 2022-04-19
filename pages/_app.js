import "../src/styles/globals.scss";
import Router from "next/router";
import NProgress from "nprogress";
import { ApolloProvider } from "@apollo/client";
import client from "../src/utils/apollo-client";
import "../src/styles/innerHTML.css";

// import { useRouter } from "next/router";
// import { useEffect } from "react";

NProgress.configure({ showSpinner: false });
Router.events.on("routeChangeStart", () => NProgress.start());
Router.events.on("routeChangeComplete", () => NProgress.done());
Router.events.on("routeChangeError", () => NProgress.done());

function MyApp({ Component, pageProps }) {
  // const { pathname } = useRouter();
  // useEffect(() => {
  //   // some browsers (like safari) may require a timeout to delay calling this
  //   // function after a page has loaded; otherwise, it may not update the position
  //   setTimeout(function () {
  //     //your code to be executed after 1 second
  //     window.scrollTo(0, 0);
  //   }, 200);
  // }, [pathname]);

  return (
    <ApolloProvider client={client}>
      <Component {...pageProps} />
    </ApolloProvider>
  );
}

export default MyApp;
