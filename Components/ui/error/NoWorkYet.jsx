import React from "react";
import Image from "next/image";
import greenRectangle from "public/greenRectangle.png";
import { useRouter } from "next/router";
import useMyPageTranslation from "locale/useMypageTranslation";

const NoWorkYet = () => {
  const { push } = useRouter();
  const { noWorkYetI18, registerNewNftI18 } = useMyPageTranslation();

  return (
    <div className="flex flex-col items-center text-[#666] pt-[100px] mb-[81px]">
      <div className="flex flex-col items-center justify-center">
        <div>
          <Image  src={greenRectangle} alt="greenRectangle" width={242} height={242} />
        </div>
        <div className="text-container">
          <p className="font-noto font-medium text-[20px]">{noWorkYetI18}</p>
        </div>
      </div>
      <button
        onClick={() => push("/art/createArtwork")}
        className="flex lg:justify-between py-[10px] px-[25px] bg-[#323232] hover:bg-[#413f3f] rounded-[4px] text-[#fff] text-[20px] items-center mt-[36px]"
      >
        {registerNewNftI18}
      </button>
    </div>
  );
};

export default NoWorkYet;
