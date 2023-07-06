/**
 * @createdBy Narada0927
 * @maintanedBy PhillAnderson
 */
import { useState } from "react";
import icon from "public/icone.svg";
import Image from "next/image";
import faceIcon from "public/face.svg";
import Checkbox from "Components/ui/checkbox/Checkbox";

import useMypageTranslation from "locale/useMypageTranslation";
import useAlertTranslation from "locale/useAlertTranslation";
import usePopup from "Components/ui/popup/usePopup";

function Deactivate() {
  const {
    before_canceling_membershipI18,
    deactivateWarningI18,
    deactivateDeletedI18,
    deactivateprofileTextI18,
    all_instructions_agree_themI18,
    withdrawI18,
    withdrawalI18
  } = useMypageTranslation();
  const { checkInstClickCheckboxI18 } = useAlertTranslation();
  const { handleShowModal, MODAL_TYPES } = usePopup()
  const [agree, setAgree] = useState(0);

  function handleOpen() {
    if (!agree) {
      alert(checkInstClickCheckboxI18);
      return
    }
    handleShowModal(MODAL_TYPES.DEACTIVATE)
  }

  return (
    <>
      <div className="w-full">
        <h1 className="text-[22px] font-[700] text-[#D4D4D4] pb-10">
          {withdrawalI18}
        </h1>
        <div className="w-full flex font-noto flex-col items-center justify-center">
          <div className="bg-[#252525] w-full py-[50px] text-center">
            <div>
              <Image  src={faceIcon} alt="face" />
            </div>
            <div className="mx-auto flex gap-3 justify-center items-center">
              <h1 className="font-[600] text-[#fff] lg:text-[21px] md:text-[18px]">
                {before_canceling_membershipI18}
              </h1>
            </div>
            <div className="w-full text-center flex justify-center">
              <h2 className="text-[#E7E7E7] py-[14px] w-max pb-4 lg:text-[18px] text-[16px]">
                {deactivateWarningI18}
              </h2>
            </div>
            <div className="gap-3 flex flex-col-reverse md:flex-row items-center justify-center pb-[21px]">
              <button className="text-[#B0B0B0] text-[14px] bg-[#1C1C1C] rounded-full py-2 px-[20px]">
                {deactivateDeletedI18}
              </button>
              <h3 className="text-[16px] text-[#8E8E8E] font-[400]">
                {deactivateprofileTextI18}
              </h3>
            </div>
          </div>
          <div className="flex my-5 gap-2 items-center">
            <Checkbox
              id="check"
              checked={agree}
              onChange={(e) => setAgree(e.target.checked)}
            />
            <label
              htmlFor="check"
              className="text-[#DDDDDD] text-[18px] font-[400] cursor-pointer"
            >
              {all_instructions_agree_themI18}
            </label>
          </div>
          <div className="w-full flex gap-2 py-[50px] items-center justify-center">
            <button
              onClick={handleOpen}
              className={`rounded-[5px] py-[10px] text-[18px] text-white px-[25px] font-[300] bg-[#333] ${agree
                ? "bg-[#FB3873] cursor-pointer"
                : "bg-[#252525] cursor-not-allowed"
                }`}
            >
              {withdrawI18}
            </button>
          </div>
        </div>
      </div>
    </>
  )
}

export default Deactivate