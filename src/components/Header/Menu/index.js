import { isEmpty, throttle } from "lodash";
import { useRouter } from "next/router";
import PropTypes from "prop-types";
import { useEffect, useState } from "react";
import DesktopMenu from "./Desktop";
import MobileMenu from "./Mobile";
import LanguageSelector from "./language-selector";
import { useMediaQuery } from "react-responsive";

// INFO: Language selector
const LANGUAGE_SELECTOR = false;

export default function Menu({ headerMenu, languages, slug }) {
  const { locale } = useRouter();
  const [stickyMenu, setStickyMenu] = useState(false);
  const [isMobile, setIsMobile] = useState(true);
  
    const mediaQuery = useMediaQuery({
      query: "(max-width: 768px)",
    });

  useEffect(() => {
    setIsMobile(mediaQuery);
    window.addEventListener("scroll", throttle(onScroll, 100));
    return function cleanup() {
      window.removeEventListener("scroll", throttle(onScroll, 100));
    };
  }, [mediaQuery]);

  if (isEmpty(headerMenu)) {
    return (
      <div className="bg-red-400 text-white">Header menu itams not found</div>
    );
  }

  // Set sticky if scroll
  const onScroll = () => {
    let scrollY = window.pageYOffset; //Don't get confused by what's scrolling - It's not the window
    scrollY >= 20 ? setStickyMenu(true) : setStickyMenu(false);
  };

  return (
    <>
      {isMobile ? (
        <MobileMenu
          menuItems={headerMenu?.edges}
          stickyMenu={stickyMenu}
          slug={slug}
        />
      ) : (
        <DesktopMenu
          menuItems={headerMenu?.edges}
          stickyMenu={stickyMenu}
          slug={slug}
        />
      )}
      {LANGUAGE_SELECTOR && (
        <LanguageSelector languages={languages} locale={locale} />
      )}
      {/* </div> */}
    </>
  );
}

Menu.propTypes = {
  headerMenu: PropTypes.object,
  slug: PropTypes.string,
};

Menu.defaultProp = {
  headerMenu: {},
  slug: "",
};
