import React, { useEffect, useState } from "react";
import useArtDetail from "Components/entities/artwork/detail/useArtDetail";
import useMyPageTranslation from "locale/useMypageTranslation";
import EyesWhiteIcon from "public/eyeswhite.png";
import useArtworkTranslation from "locale/useArtworkTranslation";
import { FaWonSign } from "react-icons/fa";
import Checkbox from "Components/ui/checkbox/Checkbox";
import Image from "next/image";
import useSellart from "../../../useSellart";
import DisplayPriceBtn from "./DisplayPriceBtn";
import matic_logo_white from "public/matic-logo-white.png";
import useCurrency from "common/metamask/useCurrency";
import { useRouter } from "next/router";
import InputDark from "Components/ui/input/InputDark";

function FixedPricePanel() {
  const { push, query } = useRouter()
  const { method_paymentI18 } = useMyPageTranslation();
  const [error, setError] = useState({ nonPrice: false, nonChecked: false });
  const {
    priceI18,
    plsEnterSellingPriceI18,
    noticeI18,
    noticeTextLi1I18,
    noticeTextLi2I18,
    noticeTextLi3I18,
    agreeI18,
    plsAgreeTermsI18,
    commissionI18,
    salesCommissionI18,
    creatorRoyaltyI18,
        resaleFeeI18
  } = useArtworkTranslation();
  const { artDetail } = useArtDetail();
  const {
    priceState,
    setPriceState,
    addEyesPrice,
    addMaticPrice,
    resetSellartContext,
    generatedFees
  } = useSellart();
  const [convertedWon, setConvertedWon] = useState(null);
  const { toWon, toWei, excreptWon } = useCurrency();

  async function handlePrice(value, name) {
    setPriceState((prev) => ({
      ...prev,
      newPrice: value
    }));
    setError({ ...error, nonPrice: false });
    const weiPrice = toWei(value);
    toWon(weiPrice).then((res) => setConvertedWon(res));
  }
  async function handleAllow(e) {
    const { checked } = e.target;
    setPriceState((prev) => ({ ...prev, isAllow: !prev.isAllow }));
  }
  async function handleSubmit() {
    try {

   
    if (!priceState.newPrice) {
      setError({ ...error, nonPrice: true });
      return;
    }
    if (!priceState.isAllow) {
      setError({ ...error, isAllow: true });
      return;
    }
    if (artDetail.currency === "EYES") {
      const  completed  =  await addEyesPrice(artDetail.tokenId, priceState.newPrice, artDetail?.id);
      if(completed !== 'success') {
        return
      }
      push('/art/preview/' + query.id)
    } else {
      const completed =  await addMaticPrice(artDetail.tokenId, priceState.newPrice, artDetail?.id);
      if(completed !== 'success') {
        return
      }
      push('/art/preview/' + query.id)
    } 
    
    } catch(e) {
      console.error(e)
    }
  }

  useEffect(() => {
    if (artDetail?.price !== "0") {
      toWon(artDetail?.price).then((res) => setConvertedWon(res));
    }
  }, [artDetail]);

  useEffect(() => {
    return () => resetSellartContext();
  }, []);

  return (
    <div className="w-full font-noto pb-[141px]">
      <div className="relative">
        <div className="w-full">
          <div className="w-full px-2 sm:px-0 border-y-[1px] border-[#353535] flex flex-col sm:flex-row items-start sm:items-center flex-wrap sm:h-[76px]">
            <div className="sm:w-1/4 flex items-center">
              <h1 className="lg:ml-4 ml-2 text-[16px] md:text-[18px] tracking-[-1px] leading-[59px] md:leading-[63px] text-[#fff] font-[400]">
                {method_paymentI18}
              </h1>
            </div>
            <div className="pb-2 sm:pb-0 w-full sm:w-3/4 flex">
              {artDetail?.currency === "MATIC" ? (
                <div className="bg-[#6319FF] cursor-pointer flex items-center rounded-md py-[9px] px-[20px] mr-3 text-[#fff] text-[18px] font-[500]">
                  <span className=" flex justify-center items-center w-[16px] h-[16px]">
                    <Image src={matic_logo_white} alt=""  />
                  </span>
                  <p className="text-white text-[18px] leading-[22px] font-[600] ml-2">
                    MATIC
                  </p>
                </div>
              ) : (
                <div className="bg-[#606d92] cursor-pointer flex items-center rounded-md py-2.5 px-4 text-[#000] border text-[16px] font-[600]">
                  <span className=" flex justify-center items-center">
                    <Image src={EyesWhiteIcon} alt=""  />
                  </span>
                  <p className="text-white  text-[18px] leading-[22px] font-[600] ml-2">
                    EYES
                  </p>
                </div>
              )}
            </div>
          </div>
          <div className="w-full border-b-[1px] px-2 sm:px-0 border-[#353535] flex flex-col sm:flex-row items-start sm:items-center flex-wrap sm:h-[76px]">
            <div className="sm:w-1/4 flex items-center">
              <h1 className="lg:ml-4 ml-2 text-[16px] md:text-[18px] tracking-[-1px] leading-[59px] md:leading-[63px] text-[#fff] font-[400]">
                {priceI18}
              </h1>
            </div>
            <div className="w-full pb-2 sm:pb-0 sm:w-3/4 flex">
              <div className="md:w-12/12 flex items-center">
                  <InputDark
										name='applicantAddress'
                    type='number'
										value={priceState.newPrice}
										onChange={handlePrice}
										borderColor={error.nonPrice && '#FB3873'}
                    placeholder={plsEnterSellingPriceI18}
									/>
                {/* <input
                  min={0}
                  type="number"
                  onChange={handlePrice}
                  value={priceState.newPrice || ""}
                  className={`${
                    error.nonPrice ? "border-[#FB3873]" : ""
                  } rounded-md py-[11px] pr-[70px] pl-[15px] border-[1px] border-[#C2C2C2] bg-black text-[15px] font-300`}
                  inputMode="numeric"
                  placeholder={plsEnterSellingPriceI18}
                  pattern="[0-9]+"
                /> */}
                <p className="text-[18px] leading-[28px] text-[#DDDDDD] font-[400] mx-[10px]">
                  {artDetail?.currency === "MATIC" ? "MATIC" : "EYES"}
                </p>
                {/*<div className="flex items-center text-[#666]">
                  {convertedWon && (
                    <>
                      <p>{excreptWon(convertedWon)}</p>
                      <FaWonSign />
                    </>
                  )}
                  </div>*/}
              </div>
              <div className="md:w-4/12 flex py-2 px-2">
                {error.nonPrice && (
                  <p className="text-[#FB3873]">{plsEnterSellingPriceI18}</p>
                )}
              </div>
            </div>
          </div>
        </div>
        <div className="w-full rounded-[10px] mt-[20px]">
          <div className="w-full">
            <div className="mb-[11px] lg:ml-4 ml-2">
              <h1 className="text-[16px] lg:text-[18px] text-[#fff] font-[400]">
                {noticeI18}
              </h1>
            </div>
            <div className="w-full bg-[#2F2E39] rounded-[10px]">
              <ul className="text-[16px] tracking-[-1px] leading-[28px] bg-[#2F2E39] text-[#DDDDDD] font-[300] rounded-[10px] p-[20px]">
                <li>{noticeTextLi1I18}</li>
                <li>{noticeTextLi2I18}</li>
                <li>{noticeTextLi3I18}</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-end mt-4">
          <label
            htmlFor="checkbox"
            className="inline-flex pointer items-center">
            <Checkbox id="checkbox" onClick={handleAllow} checked={priceState.isAllow} />
            <p
              htmlFor="checkbox"
              className="ml-[4px] mr-[10px] text-[16px] font-[350]">
              {agreeI18}
            </p>
            {error.nonChecked && (
              <p className="text-[#FB3873]">{plsAgreeTermsI18}</p>
            )}
          </label>
        </div>
      </div>
      {generatedFees && (
        <div className="w-full mt-8 text-[#333]">
          <h1 className="text-[20px] text-white font-[700] mb-1">{commissionI18}</h1>
          <div className="flex items-center justify-between py-3 border-b border-[#353535] text-white text-[18px] font-[400]">
            {artDetail?.resale ? (
              <>
                <p>{resaleFeeI18}</p>
                <p>{generatedFees?.resaleFee?.percent}%</p>
              </>
            ) : (
              <>
                <p>{salesCommissionI18}</p>
                <p>{generatedFees?.saleFee?.percent}%</p>
              </>
            )}
          </div>
          <div className="flex items-center justify-between py-3 border-b border-[#353535] text-white text-[18px] font-[400]">
            <p>{creatorRoyaltyI18}</p>
            <p>{artDetail?.royalty}%</p>
          </div>
        </div>
      )}
      <div className="w-full flex flex-col items-center justify-center mt-[75px]">
        <DisplayPriceBtn
          mintStatus={artDetail?.mintStatus}
          handleSubmit={handleSubmit}
        />
      </div>
    </div>
  );
}

export default FixedPricePanel;
