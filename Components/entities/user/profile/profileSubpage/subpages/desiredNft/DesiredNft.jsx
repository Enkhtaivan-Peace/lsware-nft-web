import React, { useEffect, useState } from "react";
import useArtwork from "Components/entities/artwork/useArtwork";
import DesiredNFTCard from "./DesiredNFTCard";
import ItsEmpty from "Components/ui/error/ItsEmpty";
import Pagination from "Components/ui/pagination/Pagination";
import Image from "next/image";
import useMyPageTranslation from "locale/useMypageTranslation";
import greenRectangle from "public/greenRectangle.png";
import NoWorkYet from "Components/ui/error/NoWorkYet";
import { useGlobalContext } from "common/global/useGlobalContext";
import NodataMessage from "Components/ui/error/NodataMessage";
import useCommonTranslation from "locale/useCommonTranslation";

function DesiredNft() {
  const { noDesiredNftI18 } = useCommonTranslation()
  const {
    artworksByFavorited,
    getFavoritedArtworks
  } = useArtwork();
  const { no_work_likeI18 } = useMyPageTranslation();
  const [pageNum, setPageNum] = useState(0);
  const { authUser } = useGlobalContext()
  const paginate = (num) => {
    setPageNum(num);
  };

  useEffect(() => {
    getFavoritedArtworks(pageNum)
  },[pageNum, authUser])
  return (
    <div>
      {artworksByFavorited?.result?.content?.length > 0 ? (
        <>
          <div className="lg:px-0 px-4 flex justify-center">
            <div className="w-full mt-[30px] grid md:grid-cols-2 sm:grid-cols-1 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {artworksByFavorited?.result?.content.map((artwork, idx) => (
                <>
                  <DesiredNFTCard key={"favorited-art-" + idx} {...artwork} />
                </>
              ))}
            </div>
          </div>
          <div className="flex w-full justify-center pt-[100px]">
            <Pagination
                data={getFavoritedArtworks?.result?.content}
                current={getFavoritedArtworks?.result?.number}
                totalPages={getFavoritedArtworks?.result?.totalPages}
                toLastPage={paginate}
                toFirstPage={paginate}
                toPrevPage={paginate}
                toNextPage={paginate}
                changePage={paginate}
            />
          </div>
        </>
      ) : (
        <NodataMessage text={noDesiredNftI18} />
      )}
    </div>
  )
}

export default DesiredNft