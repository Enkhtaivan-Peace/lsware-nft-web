import dynamic from "next/dynamic";
import Seo from "common/seo/Seo";
import useCommonTranslation from "locale/useCommonTranslation";
import Image from "next/image";

const MainEvent = dynamic(() => import("Components/entities/events/MainEventPagel"), { ssr: false });

function EventsPage() {
  const { preparingEventI18 } = useCommonTranslation();
  return (
    <>
      <Seo
        title="탐탐 TAMTAM - Event"
        pageDesc="디지털 아트의 모든 권리를 거래하는 NFT 마켓 플레이스 탐탐"
        keyWords="탐탐, NFT, 탐탐 NFT 마켓 플레이스, NFT 마켓, NFT 마켓플레이스, 탐탐 마켓, TAMTAM, TAMTAM NFT, NFT 아트, NFT 사진, NFT 그림, NFT 거래소, NFT 민팅, NFT 코인"
      />
      {/* <MainEvent /> */}
      <div className="flex justify-center items-center w-full min-h-full max-h-screen">
        <div className="flex flex-col justify-center items-center">
          <div className="image-container">
            <Image
              
              src="/vmmachine/vmmachine.png"
              width={284}
              height={284}
              objectFit="contain"
              alt="vm_machine"
            />
          </div>
          <p className="text-[#E0E6E8] text-[20px] font-[500] leading-[28px] mb-[373px]">
            {preparingEventI18}
          </p>
        </div>
      </div>
      <style jsx>{`
        .image-container {
          margin-top: 215px;
        }
      
      `}</style>
    </>
  );
}

export default EventsPage;
