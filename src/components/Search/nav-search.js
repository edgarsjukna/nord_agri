import SearchFormHeader from "./search-form-header";
import { useState } from "react";
import Router from "next/router";

export default function NavSearch({ slug, stickyMenu, isMobile }) {
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearchFromSubmit = (event) => {
    event.preventDefault();
    Router.push(`/search?s=${searchQuery}`);
    return null;
  };

  return (
    <>
      {slug != "search" && (
        <SearchFormHeader
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          handleSearchFromSubmit={handleSearchFromSubmit}
          stickyMenu={stickyMenu}
          isMobile={isMobile}
        />
      )}
    </>
  );
}
