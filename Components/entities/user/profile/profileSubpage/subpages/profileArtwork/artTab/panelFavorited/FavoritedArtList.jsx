import PaginationNice from "Components/ui/pagination/PaginationNice";
import React from "react";
import useArtwork from "Components/entities/artwork/useArtwork";
import FavoritedCard from "./FavoritedCard";
import ItsEmpty from "Components/ui/error/ItsEmpty";

function FavoritedArtList() {
  const {
    artworksByFavorited,
    changeArtPagination,
    artPagination,
    getFavoritedArtworks
  } = useArtwork();

  async function handlePagination(e, value) {
    await changeArtPagination(value);
    await getFavoritedArtworks(value);
  }
  
  return (
    <div>
      {artworksByFavorited?.result?.content?.length > 0 ? (
        <>
          <div className="lg:px-0 px-4 flex justify-center">
            <div className="w-full mt-[30px] grid md:grid-cols-2 sm:grid-cols-1 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {artworksByFavorited?.result?.content.map((artwork, idx) => (
                <>
                  <FavoritedCard key={"favorited-art-" + idx} {...artwork} />
                </>
              ))}
            </div>
          </div>
          <div></div>
          <div className="flex w-full justify-center pt-[100px]">
            <PaginationNice
              data={{ data: artworksByFavorited, page: artPagination?.page }}
              onChange={handlePagination}
            />
          </div>
        </>
      ) : (
        <ItsEmpty />
      )}
    </div>
  );
}

export default FavoritedArtList;
