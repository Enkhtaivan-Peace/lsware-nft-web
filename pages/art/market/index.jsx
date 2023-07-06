import { ArtworkProvider } from "Components/entities/artwork/useArtworkContext";
import Seo from "common/seo/Seo";
import dynamic from "next/dynamic";

const ClientSideMarketList = dynamic(() => import("Components/entities/artwork/MarketList"), { ssr: false } )

function Market() {
    return  ( 
        <>
             <Seo 
                title="탐탐 TAMTAM - Market"
                pageDesc='디지털 아트의 모든 권리를 거래하는 NFT 마켓 플레이스 탐탐' 
                keyWords='탐탐, NFT, 탐탐 NFT 마켓 플레이스, NFT 마켓, NFT 마켓플레이스, 탐탐 마켓, TAMTAM, TAMTAM NFT, NFT 아트, NFT 사진, NFT 그림, NFT 거래소, NFT 민팅, NFT 코인'
            />
            <ArtworkProvider>
                <ClientSideMarketList />
            </ArtworkProvider>        
        </>
    )    
}

export default Market