import React, { useEffect, useState } from "react";
import useCompetition from "./useCompetition";
import useMypageTranslation from "locale/useMypageTranslation";
import CompetitionCard from "./CompetitionCard";
import CompetitionBanner from "./CompetitionBanner";
import FilterCompetitionArtworks from "./FilterCompetitionArtwork";
import Pagination from "Components/ui/pagination/Pagination";
import useAuthUser, { useCheckUser } from "../user/auth/useAuthUser";

function ClientSideCompetitions() {
  const [sortType, setSortType] = useState("created_date,desc");
  const [competitionId, setCompetitionId] = useState(0);
  const [pageNum, setPageNum] = useState(0);
  const { contestEntryI18, NotAction1I18, NotAction2I18 } = useMypageTranslation();
  const { isLoggedIn } = useCheckUser()
  const isUserLogged =  isLoggedIn()
  const {
    competitions,
    getCompetitions,
    competitionArtworks,
    setArtPagination,
    getCompetitionArtworks,
    artPagination
  } = useCompetition();

  useEffect(() => {
    getCompetitions();
  }, [artPagination]);

  const paginate = (num) => {
    setPageNum(num);
  };

  useEffect(() => {
    if (competitionId > 0) {
      const payload = {
        random: false,
        isCompetition: true,
        competitionId: competitionId,
        sort: sortType,
        page: pageNum,
        size: 16
      }
      getCompetitionArtworks( payload, isUserLogged );
    }
  }, [competitionId, sortType, pageNum]);

  return (
    <div className="container-competition w-full text-center min-h-screen flex flex-col mx-auto">
      <div className={`h-full px-8`}>
        <CompetitionBanner competitionId={competitionId} />
        <div className="w-full text-center">
          <h1 className="text-[#E0E6E8] text-[30px] font-medium my-[80px]">
            {contestEntryI18}
          </h1>
          <FilterCompetitionArtworks
            setCompetitionId={setCompetitionId}
            setCurrentPage={setArtPagination}
            setSortType={setSortType}
            competitions={competitions}
          />
        </div>
        {competitions?.result?.[0]?.isRegister ? (
          <div className="my-[40px]">
            <button className="bg-[#292934] rounded-xl py-5 w-full cursor-default opacity-80">
              <p className="text-[20px] text-[#C1C1C1] font-[400] mb-[5px]">{NotAction1I18}</p>
              <p className="text-[20px] text-[#C1C1C1] font-[400]">{NotAction2I18}</p>
            </button>
          </div>
        ) : (
          <div></div>
        )}
        <div className="pt-[4px] w-full mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-[29px]">
          {competitionArtworks?.result?.content?.length > 0 &&
            competitionArtworks?.result?.content?.map((competitionArt, idx) => (
              <CompetitionCard key={idx} {...competitionArt} />
            ))}
        </div>
        <div className="w-full flex justify-center pt-16 pb-8">
          <Pagination
            toLastPage={paginate}
            toFirstPage={paginate}
            toPrevPage={paginate}
            toNextPage={paginate}
            totalPages={competitionArtworks?.result?.totalPages}
            data={competitionArtworks?.result?.content}
            current={competitionArtworks?.result?.number}
            changePage={paginate}
          />
        </div>
      </div>
    </div>
  );
}

export default ClientSideCompetitions;
