import { ArtworkProvider } from "../artwork/useArtworkContext";
import Container from "Components/ui/containers/Container";
import { EventProvider } from "./useEventContext";
import EventBanner from "./EventBanner";
import EventTab from "./eventTab/EventTab";

function MainEventPage() {

	return (
		<>
			<EventProvider>
				<ArtworkProvider>
					<div className="pb-8">
						<EventBanner />
						<Container>
							<EventTab />
						</Container>
					</div>
				</ArtworkProvider>
			</EventProvider>
		</>
	);
}
export default MainEventPage;
