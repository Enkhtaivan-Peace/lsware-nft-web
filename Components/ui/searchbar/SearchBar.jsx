import React, { useState } from 'react'
import { useRouter } from 'next/router';
import { BiSearch } from "react-icons/bi";
import useCommonTranslation from 'locale/useCommonTranslation';

function SearchBar() {
    const { searchbarPlaceholder } = useCommonTranslation()
    const { push } = useRouter()
    const [searchQuery, setSearchQuery] = useState("");

    function handleSearch(e) {
        push(`/art/market?artworkName=${searchQuery}`)
    }

    function handleEnterKey(e) {
        if (e.key === 'Enter') {
            push(`/art/market?artworkName=${searchQuery}`)
        }
    }

    return (
        <div className='flex-1 hidden lg:flex'>
            <div className={`w-full flex justify-between items-center border rounded-full overflow-hidden bg-white`}>
                <input
                    onKeyDown={handleEnterKey}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={searchbarPlaceholder}
                    autoComplete={"new-password"}
                    className="text-lg focus:outline-none font-[300] placeholder:font-noto placeholder:font-[300] placeholder:text-[#666] placeholder: border-l-0 w-full rounded-r-full px-4"
                />
                <span onClick={handleSearch} className="bg-white text-[#666] text-2xl py-[12px] px-[16px] cursor-pointer">
                    <BiSearch />
                </span>
            </div>
        </div>
    )
}

export default SearchBar