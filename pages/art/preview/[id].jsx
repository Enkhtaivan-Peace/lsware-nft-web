import { apis } from "utils/libs";
import { getPreRenderModel } from "common/axios/crud";
import { ArtDetailProvider } from "Components/entities/artwork/detail/useArtDetailContext";
import ArtDetail from "Components/entities/artwork/detail/ArtDetail";
import { ArtworkProvider } from "Components/entities/artwork/useArtworkContext";
import Seo from "common/seo/Seo";

 function ArtDetailPreview(props) {
    const { artwork } = props
    
    return (
      <>
        <Seo 
          title={artwork?.artworkName || '탐탐 TAMTAM artwork' }
          pageDesc='디지털 아트의 모든 권리를 거래하는 NFT 마켓 플레이스 탐탐' 
          keyWords='탐탐, NFT, 탐탐 NFT 마켓 플레이스, NFT 마켓, NFT 마켓플레이스, 탐탐 마켓, TAMTAM, TAMTAM NFT, NFT 아트, NFT 사진, NFT 그림, NFT 거래소, NFT 민팅, NFT 코인'
        />
        <ArtworkProvider>
            <ArtDetailProvider>
                <ArtDetail artwork={ artwork } />
            </ArtDetailProvider>
        </ArtworkProvider>
      </>
    );
}
export default ArtDetailPreview;

export async function getServerSideProps(context) {
  const id = context.query.id;
  const res = await getPreRenderModel(apis.artworkDetail + "/" + id);
  const artwork = await res?.result;

  if (!artwork) {
    return {
      props: {
        message: "not found"
      }
    };
  }
  return { props: { artwork } };
}
