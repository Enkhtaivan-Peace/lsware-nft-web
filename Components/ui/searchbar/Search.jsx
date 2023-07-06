import { useState, useEffect } from "react";
import { BiSearch } from "react-icons/bi";
import Router from "next/router";
import useCommonTranslation from "locale/useCommonTranslation";

const Search = (props) => {
    const [searchQuery, setSearchQuery] = useState("");
    const searchHandler = () => {
        Router.push(`/market?artworkName=${searchQuery}`);
    };
    const { searchbarPlaceholder } = useCommonTranslation();
    useEffect(() => {
        if (props.search) {
            setSearchQuery(props.search);
        }
        if (window.location.pathname !== "/market") {
            setSearchQuery("");
        }
    }, []);
    
    return (
        <div
            className={`flex-1 ${props.mobile ? "flex" : "hidden lg:flex"} searchBar`}
        >
            <form className="flex-1" onSubmit={(e) => e.preventDefault()}>
                <input
                    onKeyPress={(e) => {
                        if (e.key == "Enter") {
                            searchHandler();
                        }
                    }}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={searchbarPlaceholder}
                    style={{ height: "50px" }}
                    autoComplete={"new-password"}
                    className="search-input placeholder:text-[#666] placeholder: border-l-0"
                />
            </form>
            <button
                onClick={searchHandler}
                className="search-btn"
            >
                <BiSearch />
            </button>
        </div>
    );
};

export default Search;
