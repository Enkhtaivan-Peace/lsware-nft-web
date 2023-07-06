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
    <div ref={filterRef} className="min-w-[150px] border-b border-[#E0E6E8]">
      <div className="flex min-w-[150px] items-center gap-4 relative cursor-pointer h-[29px] text-[12px] md:text-[20px]" onClick={toggleFilter}>
        <button
          className="py-2 px-1 min-w-[150px]  md:px-1 flex justify-center items-center text-[#E0E6E8]">
          {selectedCompetition && selectedCompetition.title }
        </button>
        <BiDownArrow className={`w-[20px] h-[20px] text-[#E0E6E8] ${isOpenDropDown ? 'rotate-180' : 'rotate-0'}`} />
        {isOpenDropDown ? (
          <ul className="min-w-[150px]  block absolute overflow-hidden text-start border border-[#656565] overflow-hidden z-30 bg-[#181A1A] opacity-90 backdrop-blur-[2px]  text-[#ABABAB] top-full rounded-[8px] right-0 w-full">
            {competitions &&
              competitions?.result.map((item, idx) => {
                return (
                  <li
                    key={"dwadw" + idx}
                    onClick={() => filterCompetitionArtworks("", item)}
                    className="py-2 px-2 truncate cursor-pointer  hover:text-[#fff] border-b text-start">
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
