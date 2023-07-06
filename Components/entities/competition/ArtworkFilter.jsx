import React, { useRef, useState, useEffect } from "react";
import { AiOutlineSortAscending } from "react-icons/ai";
import useCommonTranslation from "locale/useCommonTranslation";
import { useCallback } from "react";
import { useRouter } from "next/router";
import Image from "next/image";

function ArtworkFilter({ setSortType, setCurrentPage }) {
  const {
    byPriceI18,
    newestI18,
    byLikeI18,
  } = useCommonTranslation();
  const ref = useRef();
  const { locale } = useRouter();
  const [sortTitle, setSortTitle] = useState("");
  const [sorting, setSorting] = useState(false);
  const [isOpenDropDown, setIsOpenDropdown] = useState(false);
  const [isRandom, setIsRandom] = useState(false);
  const [initiate, setInitiate] = useState(true);

  function toggleFilter() {
    setIsOpenDropdown((prev) => !prev);
  }

  const sortArtworks = useCallback((val, SortTitle) => {
    localStorage.setItem("sortedState", val + "~" + SortTitle);
    setIsRandom(false);
    setSorting(false);
    setSortTitle(SortTitle);
    setSortType(val);
    setCurrentPage(0);
  }, [])

  const shuffle = (array) => {
    return array;
  };

  useEffect(() => {
    setSortTitle(newestI18);
  }, [locale]);

  useEffect(() => {
    if (localStorage.sortedState && initiate) {
      const values = localStorage.sortedState.split("~");
      setInitiate(false);
    }
  }, [initiate, sortArtworks]);

  return (
    <div ref={ref} style={{ minWidth: "66px !important" }} className="relative" onClick={toggleFilter}>
      <button onClick={() => setSorting(!sorting)} className="w-full flex gap-[5px] items-center px-[5px] h-[34px] bg-transparent border focus:outline-none border-[#4E4949] rounded-md ">
          {/* <AiOutlineSortAscending className="md:hidden" /> */}
          <div className="truncate">
            <p className="font-[400] text-[16px] text-[#ABABAB] leading-[36px] -tracking-[0.24px]">{sortTitle}</p>
          </div>
          <Image  src={'/downIcon.svg'} width={26} height={26} alt="downIcon" className={`${ sorting ? 'rotate-180' : 'rotate-0' }`} />
      </button>
      {sorting && (
        <ul className="block absolute overflow-hidden text-center z-30 bg-[#181A1A] text-[#ABABAB] top-full rounded-b border-[#656565] right-0 w-full">
          <li onClick={() => sortArtworks("created_date,desc", newestI18)}
            className="py-2 px-4 truncate cursor-pointer hover:text-[#fff] text-center border-b border-[#656565]">
            {newestI18}
          </li>
          <li onClick={() => sortArtworks("price,desc", byPriceI18)} className="py-2 px-4 cursor-pointer hover:text-[#fff] text-center border-b border-[#656565]">
            {byPriceI18}
          </li>
          <li onClick={() => sortArtworks("like_count,desc", byLikeI18)} className="py-2 px-4 t truncate cursor-pointer hover:text-[#fff] text-center border-b border-[#656565]">
            {byLikeI18}
          </li>
        </ul>
      )}
    </div>
  );
}

export default ArtworkFilter;
