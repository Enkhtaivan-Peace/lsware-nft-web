import React, { useEffect, useState } from "react";
import useArtwork from "Components/entities/artwork/useArtwork";
import DesiredNFTCard from "./DesiredNFTCard";
import ItsEmpty from "Components/ui/error/ItsEmpty";
import Pagination from "Components/ui/pagination/Pagination";
import NoWorkYet from "Components/ui/error/NoWorkYet";

function DesiredNft() {
  const {
    artworksByFavorited,
    getFavoritedArtworks
  } = useArtwork();
  const [pageNum, setPageNum] = useState(0);

  const paginate = (num) => {
    setPageNum(num);
  };

  useEffect(() => { 
    getFavoritedArtworks(pageNum)
  },[pageNum])

  return (
    <div>
      {artworksByFavorited?.result?.content?.length > 0 ? (
        <>
          <div className="hidden md:block">
            <div className="favoriteMarket-container">
              {artworksByFavorited?.result?.content.map((artwork, idx) => (
                <>
                  <DesiredNFTCard key={"favorited-art-" + idx} {...artwork} />
                </>
              ))}
            </div>
          </div>
          <div></div>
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
        <div className="mt-8 col-span-full h-[500px] flex flex-col justify-center items-center">
          <NoWorkYet />
        </div>
      )}
    </div>
  )
}

export default DesiredNft