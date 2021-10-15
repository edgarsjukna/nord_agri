import PropTypes from "prop-types";
import SearchIcon from "../../../src/components/Icons/search";

export default function SearchForm({
  searchQuery,
  setSearchQuery,
  handleSearchFromSubmit
}) {
  return (
    <div>
      <form
        className="flex w-full justify-center"
        onSubmit={handleSearchFromSubmit}
      >
        <div className="block relative w-full">
          <span className="h-full absolute inset-y-0 left-0 flex items-center pl-4">
            <div>
              <SearchIcon classes={"text-na-gray-dark text-2xl"} />
            </div>
          </span>
          <input
            type="text"
            placeholder="Search..."
            value={searchQuery}
            onChange={event => setSearchQuery(event.target.value)}
            className={`border focus:border-na-gray-dark placeholder-gray-400 focus:bg-white focus:placeholder-gray-600 text-sm focus:outline-none w-full p-4 pl-12 rounded-l-sm`}
          />
        </div>
        <input
          type="submit"
          value="Search"
          onClick={handleSearchFromSubmit}
          className={`hover:bg-na-gray-dark bg-na-gray-dark text-white border-none py-1 px-6 md:px-10 focus:outline-none rounded-r-sm cursor-pointer`}
        />
      </form>
    </div>
  );
}

SearchForm.propTypes = {
  searchQuery: PropTypes.string,
  setSearchQuery: PropTypes.func,
  handleSearchFromSubmit: PropTypes.func
};

SearchForm.defaultTypes = {
  searchQuery: "",
  setSearchQuery: () => null,
  handleSearchFromSubmit: () => null
};
