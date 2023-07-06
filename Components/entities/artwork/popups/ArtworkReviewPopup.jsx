import MainPopup from 'Components/ui/popup/MainPopup'
import usePopup from 'Components/ui/popup/usePopup'
import PopupHeader from "Components/ui/popup/popupMaterials/PopupHeader";
import PopupContainer from "Components/ui/popup/popupMaterials/PopupContainer";
import PopupContent from "Components/ui/popup/popupMaterials/PopupContent";
import PopupActionButtons from "Components/ui/popup/popupMaterials/PopupActionButtons";
import matic_logo from "public/matic-logo.png";
import eyesicon from "public/eyesicon.svg";
import useArtworkTranslation from 'locale/useArtworkTranslation'
import useMyPageTranslation from 'locale/useMypageTranslation'
import React, { useEffect, useState } from 'react'
import { PlayCircle } from "@mui/icons-material";
import { VolumeUp } from "@mui/icons-material";
import { HiCheck } from "react-icons/hi";
import Image from 'next/image'
import useFee from '../useFee'
import closeIcon from "public/close.svg";
import headIco from "public/headIcon.svg";
import EditRow from "Components/ui/table/Row";
import { commonAudioTypes, commonNotImageTypes, commonVideoTypes } from "utils/libs";

function ArtworkReviewPopup() {
    const {
        artworkCheckLayerTitleI18,
        doesnt_existI18,
        workDesc,
        authorIntroductionI18,
        creatorRoyaltyI18,
        copyrightLicenseI18,
        copyright_registeredI18,
        commissionI18,
        NFT_issuanceI18,
        token_issuanceI18,
        allRightsI18,
        caseI18,
        workInformation,
        retention,
        charge,
        creator_royaltyI18
    } = useArtworkTranslation()
    const {
        worknameI18,
        method_paymentI18,
        ownershipI18,
        confirmI18
    } = useMyPageTranslation()
    const [handledContracts, setHandledContracts] = useState(null)
    const {
        getCurrentModalprops,
        hideModal,
        popupProps,
    } = usePopup()
    const { getFee, feeObject } = useFee()
    const artwork = popupProps?.artwork

    const formData = {
        image: artwork?.file,
        coverImage: artwork?.coverImage,
        coverImage2: artwork?.coverImage2,
    };
    const form = new FormData();
    form.append("image", formData.image);
    formData.coverImage && form.append("coverImage", formData.coverImage);
    formData.coverImage2 && form.append("coverImage2", formData.coverImage2);

    async function createContractDocs(contractDocuments) {
        if (!contractDocuments) return
        const arr = [];
        contractDocuments.forEach((el, index) => {
            el.rights.forEach((r) => {
                const contract = arr.find((elem) => elem.code === r.code);
                if (contract) {
                    const contractIndex = arr.findIndex(
                        (elem) => elem.code === r.code
                    );
                    arr[contractIndex] = {
                        ...arr[contractIndex],
                        count: arr[contractIndex].count + 1,
                    };
                } else {
                    arr.push({
                        code: r.code,
                        count: 1,
                    });
                }
            });
        });
        return arr
    }

    useEffect(() => {
        getCurrentModalprops().then((modalProps) => {
            getFee("ARTWORK_REGISTRATION", modalProps.artwork?.currency)
            createContractDocs(modalProps.artwork.contractDocuments).then((data) => (
                setHandledContracts(data)
            ))
        })
    }, [])

    return (
        <MainPopup>
            <PopupContainer>
                <PopupHeader text={artworkCheckLayerTitleI18} />
                <PopupContent>
                    <div className="flex flex-row">
                        <div>
                            <div className="mt-1 sm:mt-6 flex items-center justify-center relative w-[250px] mx-auto h-[200px] overflow-hidden">
                                <Image
                                    src={artwork?.thumbnailUrl2x ? artwork?.thumbnailUrl2x : '/art1.jpg'}
                                    alt=""
                                    unoptimized
                                    objectFit="cover"
                                    layout="fill"
                                    className="mx-auto rounded-xl"
                                    priority
                                    
                                />
                            </div>
                            <div className="w-full mt-[44px]">
                                <div className="my-[10px] border-b border-[#DDDDDD]"></div>
                                <div className="flex justify-between">
                                    <div>{method_paymentI18}</div>
                                    <div>
                                        <Image
                                            width={14}
                                            height={14}
                                            src={
                                                artwork?.currency == "EYES"
                                                    ? eyesicon
                                                    : matic_logo
                                            }
                                            alt=""
                                            
                                        />
                                        <span className="ml-1 font-[400]">
                                            {artwork?.currency}
                                        </span>
                                    </div>
                                </div>
                                <div className="my-[10px] border-b border-[#4E4E4E]"></div>
                            </div>
                        </div>
                        <div>
                            <div className="w-[790px] flex flex-col gap-1 pt-[20px] px-[30px]">
                                <div className="flex flex-row gap-2">
                                    <Image src={headIco} alt="" />
                                    <h1 className="text-[22px] font-medium text-white">
                                        {workInformation}
                                    </h1>
                                </div>
                                <div className="py-1 border-b border-[#DDDDDD]"></div>
                                <EditRow title={worknameI18}>
                                    {artwork?.artworkName || doesnt_existI18}
                                </EditRow>
                                <EditRow title={workDesc}>
                                    {artwork?.description || doesnt_existI18}
                                </EditRow>
                                <EditRow title={authorIntroductionI18}>
                                    {artwork?.artistDescription || doesnt_existI18}
                                </EditRow>
                            </div>
                            <div className="w-[790px] flex flex-col gap-1 pt-[30px] px-[30px]">
                                <div className="flex flex-row gap-2">
                                    <Image src={headIco} alt=""  />
                                    <h1 className="text-[22px] font-medium text-white">
                                        {retention}
                                    </h1>
                                </div>
                                <div className="py-1 border-b border-[#DDDDDD]"></div>
                                <EditRow title={ownershipI18}>
                                    {artwork?.royalty > 0 ? (
                                        <div className="flex items-center">
                                            <p className="ml-[4px] mr-[10px]">
                                                O
                                            </p>
                                            <span className="text-[#9887FF] font-[350px] ml-2">
                                                {creator_royaltyI18} {artwork?.loyaltyPercent}%
                                            </span>
                                        </div>
                                    ) : (
                                        ""
                                    )}
                                </EditRow>
                                <EditRow title={copyrightLicenseI18}>
                                    <div className="flex items-center text-[14px] flex-wrap gap-2">
                                        {artwork?.rights?.length > 0
                                            ? artwork?.rights.map((right, index) => {
                                                return (
                                                    <div key={`right-${index}`} className="flex border-[0.5px] border-[#C5C8D2] rounded-full items-center px-3 py-1">
                                                        <p className="text-[#DDDDDD] text-[15px] font-[400] ml-[4px] mr-[10px]">
                                                            {allRightsI18[right.code]}
                                                        </p>
                                                    </div>
                                                );
                                            })
                                            : "rights will be here"}
                                    </div>
                                </EditRow>
                                <EditRow title={copyrightLicenseI18}>
                                    <div className="flex flex-wrap">
                                        {handledContracts?.length > 0
                                            ? handledContracts.map((contract, index) => (
                                                <div key={`contract-${index}`} className="flex items-center mr-4">
                                                    <div className="mr-2 h-[3px] w-[2px] bg-[#999999]"></div>
                                                    {allRightsI18[contract.code]}
                                                    <span className="text-[#ff00e4] font-medium ml-1">
                                                        ({contract.count}
                                                        {caseI18})
                                                    </span>
                                                </div>
                                            ))
                                            : doesnt_existI18}
                                    </div>
                                </EditRow>
                                <EditRow title={copyright_registeredI18}>
                                    <div className="flex items-center">
                                        <span>
                                            {artwork?.copyrightFileName ? artwork?.copyrightFileName : doesnt_existI18}
                                        </span>
                                    </div>
                                </EditRow>
                            </div>
                            <div className="w-[790px] flex flex-col gap-1 pt-[30px] px-[30px]">
                                <div className="flex flex-row gap-2">
                                    <Image  src={headIco} alt="" />
                                    <h1 className="text-[22px] font-medium text-white">
                                        {charge}
                                    </h1>
                                </div>
                                <div className="py-1 border-b border-[#DDDDDD]"></div>
                                <EditRow title={NFT_issuanceI18}>
                                    <div className="flex items-center justify-between py-3">
                                        <p>
                                            {feeObject?.feeDetail?.percent} &nbsp;{artwork?.currency}
                                        </p>
                                    </div>
                                </EditRow>
                            </div>
                        </div>
                    </div>
                </PopupContent>
                <div className="w-full flex flex-row justify-end font-[300] gap-[10px] px-[30px] mt-[35px]">
                    <button className="max-w-[107px] w-full bg-[#FB3873] cursor-pointer text-white py-[6px] focus:outline-none text-center rounded-[5px]" onClick={() => hideModal()}>
                        <h1 className="text-[18px] font-[500]">{confirmI18}</h1>
                    </button>
                </div>
            </PopupContainer>
        </MainPopup>
    )
}

export default ArtworkReviewPopup