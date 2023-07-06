import React, { useEffect, useRef, useState } from "react";
import { BiDownArrow } from "react-icons/bi";
import useOnClickOutside from "common/mouse/useOnClickOutside";

function CompetitionFilter({ setCompetitionId, setCurrentPage, competitions }) {
  const filterRef = useRef();
  const [isOpenDropDown, setIsOpenDropdown] = useState(false);

  useOnClickOutside(filterRef, () => setIsOpenDropdown(false));

  const [selectedCompetition, setSelectedCompetition] = useState(null);

  function toggleFilter() {
    setIsOpenDropdown((prev) => !prev);
  }

  function filterCompetitionArtworks(val, competition) {
    const { id, title } = competition;
    localStorage.setItem("sortedState", val + "~" + title);

    setSelectedCompetition(competition);
    setIsOpenDropdown(false);
  }

  useEffect(() => {
    if (competitions && competitions?.result?.length > 0) {
      setSelectedCompetition(competitions?.result[0]);
    }
  }, [competitions]);

  useEffect(() => {
    if (selectedCompetition) {
      setCompetitionId(selectedCompetition.id);
      setCurrentPage(0);
    }
  }, [selectedCompetition]);

  return (
    <div ref={filterRef} className=" border-b border-[#E0E6E8]">
      <div className="flex items-center gap-4 relative cursor-pointer h-[29px] text-[12px] md:text-[20px]" onClick={toggleFilter}>
        <button
          className="py-2 px-1 md:px-1 flex justify-center items-center text-[#E0E6E8]">
          {selectedCompetition && selectedCompetition.title }
        </button>
        <BiDownArrow className={`w-[20px] h-[20px] text-[#E0E6E8] ${isOpenDropDown ? 'rotate-180' : 'rotate-0'}`} />
        {isOpenDropDown ? (
          <ul className="block absolute overflow-hidden text-center z-30 bg-[#181A1A] text-[#ABABAB] top-full rounded-b border-[#656565] right-0 w-full">
            {competitions &&
              competitions?.result.map((item, idx) => {
                return (
                  <li
                    key={"dwadw" + idx}
                    onClick={() => filterCompetitionArtworks("", item)}
                    className="py-2 px-4 truncate cursor-pointer bg-[#181A1A] hover:text-[#fff] border-b border-[#E0E6E8] text-center">
                    {item.title}
                  </li>
                );
              })}
          </ul>
        ) : null}
      </div>
    </div>
  );
}

export default CompetitionFilter;
