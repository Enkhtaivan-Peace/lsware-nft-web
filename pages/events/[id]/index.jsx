import Seo from "common/seo/Seo";
import { useRouter } from "next/router";

function EventDetailPreview() {
	const router = useRouter();
	return (
		<>
			<Seo
				title={"탐탐 TAMTAM artwork"}
				pageDesc="디지털 아트의 모든 권리를 거래하는 NFT 마켓 플레이스 탐탐"
				keyWords="탐탐, NFT, 탐탐 NFT 마켓 플레이스, NFT 마켓, NFT 마켓플레이스, 탐탐 마켓, TAMTAM, TAMTAM NFT, NFT 아트, NFT 사진, NFT 그림, NFT 거래소, NFT 민팅, NFT 코인"
			/>
			<>asd</>
			{/* <EventProvider> */}
			{/* <ArtworkProvider>
					<ArtDetailProvider>
						<ArtDetail artwork={+router.query.id} isEvent />
					</ArtDetailProvider>
				</ArtworkProvider> */}
			{/* </EventProvider> */}
		</>
	);
}
export default EventDetailPreview;

// export async function getServerSideProps(context) {
// 	const id = context.query.id;
// 	const res = await getPreRenderModel(apis.artworkDetail + "/" + id);
// 	const artwork = await res?.result;

// 	if (!artwork) {
// 		return {
// 			props: {
// 				message: "not found"
// 			}
// 		};
// 	}
// 	return { props: { artwork } };
// }
