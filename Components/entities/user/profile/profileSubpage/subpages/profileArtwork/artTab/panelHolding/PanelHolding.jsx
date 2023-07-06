import React, { useEffect } from "react";
import Loader from "Components/ui/loader";
import useArtwork from "Components/entities/artwork/useArtwork";
import ItsEmpty from "Components/ui/error/ItsEmpty";
import PerWork from "./PerWork";
import PerWorkInfo from "./PerWorkInfo";
import axios from "axios";

function HoldingPanel() {
  const {
    changeArtPagination,
    getStockArtworks,
    artPagination,
    setArtPagination,
    artworkLoading,
    artworksByStocked
  } = useArtwork();

  async function downloadImage(url, imageFile, fileType) {
    if (!imageFile) return;
    let imgUrl = imageFile.url;
    try {
      if ("AUDIO" === fileType) {
        const downloadUrl = `${process.env.url}/files/download/${imageFile.id}`;
        var xhr = new XMLHttpRequest();
        xhr.open("POST", downloadUrl);
        xhr.responseType = "arraybuffer";
        xhr.onload = function () {
          if (this.status === 200) {
            var blob = new Blob([xhr.response], { type: "application/zip" });
            var objectUrl = URL.createObjectURL(blob);
            const fileNm =
              imageFile?.name.split(".").slice(0, -1).join(".") + ".zip";
            const link = document.createElement("a");
            link.href = objectUrl;
            link.setAttribute("download", fileNm);
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(objectUrl);
          }
        };
        xhr.setRequestHeader(
          "Authorization",
          `Bearer ${JSON.parse(localStorage.user).token}`
        );
        xhr.send();
        return;
      }
      if (imageFile.mimeType === "image/gif") {
        const { data } = await axios.post("/api/downloadNft", { url: url });
        imgUrl = data.url;
      }
      const image = await fetch(imgUrl);
      const imageBlog = await image.blob();
      const objectUrl = URL.createObjectURL(imageBlog);
      const link = document.createElement("a");
      link.href = objectUrl;
      link.setAttribute("download", imageFile?.name);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(objectUrl);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    getStockArtworks({
      size: 8
    });
    return () => {
      setArtPagination((prev) => ({ ...prev, page: 1 }));
    };
  }, []);

  return (
    <>
      {artworkLoading?.artworksByStockedLoading ? (
        <Loader />
      ) : (
        <>
          {artworksByStocked?.result?.content?.length > 0 ? (
            <>
              {artworksByStocked?.result.content.map((artwork, idx) => {
                const {
                  id: artworkId,
                  heartCount,
                  artworkName,
                  authorName,
                  authorId,
                  authorProfileImg,
                  tamtamApproved,
                  copyrightRegistered,
                  exposeVerify,
                  isVerified,
                  rights,
                  licenseRights,
                  fileType,
                  imageUrl
                } = artwork;
                return (
                  <>
                  <div className="w-full">
                    <div
                      className={`w-full h-[470px] rounded-2xl overflow-hidden rounded-t-[20px] recent-work`}>
                      <div className="w-full h-2/3 relative">
                        <div className="h-full w-full">
                          <PerWork
                            data={{
                              artworkId,
                              img: artwork.thumbnailUrl2x,
                              heartCount,
                              fileType,
                              imageUrl
                            }}
                          />
                        </div>
                      </div>
                      <div className={`py-[15px] px-[20px] flex-1 rounded-b-[20px] bg-black`}>
                        <div className="w-full flex flex-col text-left h-full">
                          <PerWorkInfo
                            data={{
                              artworkId,
                              artworkName,
                              authorName,
                              authorProfileImg,
                              tamtamApproved,
                              copyrightRegistered,
                              exposeVerify,
                              isVerified
                            }} />
                        </div>
                      </div>
                    </div>
                    </div>
                  </>
                );
              })}
            </>
          ) : (
            <ItsEmpty />
          )}
        </>
      )
      }
    </>
  )
}

export default HoldingPanel;
