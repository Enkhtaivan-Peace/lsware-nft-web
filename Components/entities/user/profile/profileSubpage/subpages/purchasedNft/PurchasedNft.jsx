import React, { useEffect, useState } from "react";
import useArtwork from "Components/entities/artwork/useArtwork";
import ItsEmpty from "Components/ui/error/ItsEmpty";
import axios from "axios";
import Image from "next/image";
import greenRectangle from "public/greenRectangle.png";
import PurchasedNFTCard from "./PurchasedNFTCard";
import Pagination from "Components/ui/pagination/Pagination";
import NoWorkYet from "Components/ui/error/NoWorkYet";
import useMyPageTranslation from "locale/useMypageTranslation";
import NodataMessage from "Components/ui/error/NodataMessage";
import useCommonTranslation from "locale/useCommonTranslation";

function PurchasedNft() {
    const { noPurchasedNftI18 } = useCommonTranslation()
    const {
        changeArtPagination,
        getStockArtworks,
        artworksByStocked
    } = useArtwork();
    const { no_work_purchaseI18, registerNewNftI18 } = useMyPageTranslation();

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

    const [pageNum, setPageNum] = useState(0);

    const paginate = (num) => {
        setPageNum(num);
    };

    useEffect(() => {
        getStockArtworks(pageNum)
    }, [pageNum])

    return (
        <>
            <div>
                {artworksByStocked?.result?.content?.length > 0 ? (
                    <>
                        <div className="lg:px-0 px-4 flex justify-center">
                            <div className="w-full mt-[30px] grid md:grid-cols-2 sm:grid-cols-1 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                                {artworksByStocked?.result?.content.map((artwork, idx) => (
                                    <>
                                        <PurchasedNFTCard key={"favorited-art-" + idx} {...artwork} />
                                    </>
                                ))}
                            </div>
                        </div>
                        <div></div>
                        <div className="flex w-full justify-center pt-[100px]">
                            <Pagination
                                toLastPage={paginate}
                                toFirstPage={paginate}
                                toPrevPage={paginate}
                                toNextPage={paginate}
                                totalPages={artworksByStocked?.result?.totalPages}
                                data={artworksByStocked?.result?.content}
                                current={artworksByStocked?.result?.number}
                                changePage={paginate}
                            />
                        </div>
                    </>
                ) : (
                    <NodataMessage text={noPurchasedNftI18} />
                )}
            </div>
        </>
    )
}
export default PurchasedNft