import Seo from "common/seo/Seo";
import { useRouter } from "next/router";

function EventDetailPreview() {
	const router = useRouter();
	return (
		<>
			<Seo title="Event"/>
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
