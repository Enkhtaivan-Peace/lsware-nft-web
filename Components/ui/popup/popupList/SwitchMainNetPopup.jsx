/**
 * @createdBy Phill Anderson 2022/12/16
 */
import React from "react";
import MainPopup from "../MainPopup";
import Image from "next/image";
import { useGlobalModalContext } from "../useModalcontext";
import useMetaNetwork from "common/metamask/useMetaNetwork";
import useAlertTranslation from "locale/useAlertTranslation";

function SwitchMainNetPopup() {
  const { clickSwitchNetworkBtnI18, networkChangeI18, changePolygonI18 } = useAlertTranslation();
  const { hideModal } = useGlobalModalContext();
  const { switchNetwork } = useMetaNetwork();
  function doSwitchNetwork() {
    switchNetwork(process.env.MATIC_CHAIN_ID)
      .then((res) => hideModal())
      .catch((e) => {
          console.error("network солиход гарсан алдаа", e);
          alert(e);
      });
  }
  return (
    <MainPopup>
      <div className=" font-noto text-white rounded-lg p-4 bg-[#111111]">
        <div className="relative w-full py-3 border-b border-[#666666]">
          <h2 className=" text-center text-[22px] mt-[-16px] leading-8">
            {networkChangeI18}
          </h2>
          <button  className="popup-close-btn absolute right-0 top-0" onClick={hideModal}>
            <Image src="/close.png" width="20" height="20" alt="close"/>
          </button>
        </div>
        <div className="flex flex-col w-full px-[30.5px] text-center">
          <p className=" font-bold mt-[20px] text-xl tracking-wide">
            {changePolygonI18}
          </p>
          <p className=" text-[#F1F1F1] text-lg mt-[5px] font-normal">
            {clickSwitchNetworkBtnI18}
          </p>
          <div className=" pt-5 pb-2">
            <button onClick={() => doSwitchNetwork()}>
              <Image  src={"/polygonIconPulse.png"} width={106} height={106} alt="polygonIcon"/>
            </button>
          </div>
        </div>
      </div>
    </MainPopup>
  );
}

export default SwitchMainNetPopup;
