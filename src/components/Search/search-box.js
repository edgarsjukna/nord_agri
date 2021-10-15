import SearchForm from "./search-form";
import PropTypes from "prop-types";

export default function SearchBox({ searchQuery, setSearchQuery, handleSearchFromSubmit }) {
  return (
    <div className="w-full bg-white border-b ">
      <div className="info max-w-xl mx-auto pt-10 pb-14">
        <h2 className="text-na-gray-dark text-center text-2xl mb-6">Find Your needs</h2>
        <SearchForm searchQuery={searchQuery} setSearchQuery={setSearchQuery} handleSearchFromSubmit={handleSearchFromSubmit} />
      </div>
    </div>
  );
}

SearchBox.propTypes = {
  searchQuery: PropTypes.string,
  setSearchQuery: PropTypes.func,
  handleSearchFromSubmit: PropTypes.func
};

SearchBox.defaultTypes = {
  searchQuery: "",
  setSearchQuery: () => null,
  handleSearchFromSubmit: () => null
};
