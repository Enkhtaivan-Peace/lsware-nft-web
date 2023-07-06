import Artist from "Components/entities/artist/ArtistDetail";
import { ArtworkProvider } from "Components/entities/artwork/useArtworkContext";
import { getPreRenderModel } from "common/axios/crud";
import Seo from "common/seo/Seo";
import { apis } from "utils/libs";

function ArtistPage(props) {

    return (
        <>
            <Seo 
                title="Artist | TAMTAM"
                preloadImg={props.artist.profileThumbUrl}
                pageDesc='디지털 아트의 모든 권리를 거래하는 NFT 마켓 플레이스 탐탐' 
                keyWords='탐탐, NFT, 탐탐 NFT 마켓 플레이스, NFT 마켓, NFT 마켓플레이스, 탐탐 마켓, TAMTAM, TAMTAM NFT, NFT 아트, NFT 사진, NFT 그림, NFT 거래소, NFT 민팅, NFT 코인'
            />
            <Artist artist={props.artist} />
        </>
    )
}

export async function getServerSideProps(context) {
    const id = context.query.id
    const res = await getPreRenderModel(apis.artist + `/${id}`)
    const artist = await res?.result

    if(!artist) {
        return {
            props: {
                message: 'not found'
            }
        }
    }
    return {
        props: { artist }
    }
}
export default ArtistPage;
