import dynamic from "next/dynamic";
import { useEffect } from "react";
import ThumbNail from "Components/entities/artwork/detail/ThumbNail";
import useArtDetail from "Components/entities/artwork/detail/useArtDetail";
import SideButtons from "./SideButtons";
const MainInfo = dynamic(() => import("./MainInfo"), { ssr: false });
import AuthorDesc from "./AuthorDesc";
import ArtDesc from "./ArtDesc";
import LicenseHistory from "./LicenseHistory";
import ChainInformation from "./ChainInformationl";
import ProjectIntroduction from "Components/entities/events/detail/ProjectIntroductionl";
import ProjectTeamIntroduction from "Components/entities/events/detail/ProjectTeamIntroductionl";
import { useRouter } from "next/router";

const TransactionHistory = dynamic(() => import("./TransactionHistory"), {
	ssr: false
});

function ArtDetail(props) {
	const { artwork, isEvent } = props;
	const { getArtDetail } = useArtDetail();
	useEffect(() => {
		if(artwork){
			getArtDetail(typeof artwork === "number" ? artwork : artwork?.id);
		}
	}, [artwork]);

	return (
		<div className="w-full pt-5">
			<div className="lg:px-[255px] md:px-4 px-2 lg:pb-[255px] pb-10">
				<div className="flex w-full flex-col 2xl:flex-row gap-6 ls:items-stretch">
					<div className="flex w-full flex-col 2xl:flex-row justify-between ">
						<div className="lg:w-full md:w-1/2 2xl:w-[57.4468%] 2xl:min-h-[690px] sm:w-full lg:h-full xl:min-h-[630px] xl:w-full  h-[400px]">
							<ThumbNail />
							{/* <SideButtons /> */}
						</div>
						<div className="h-full lg:w-full md:w-1/2 2xl:w-[40.4255%] 2xl:min-h-[690px] sm:w-full relative">
							<MainInfo isEvent={isEvent} />
						</div>
					</div>
				</div>
				{isEvent ? (
					<>
						<ProjectIntroduction />
						<ProjectTeamIntroduction />
					</>
				) : (
					<>
						<AuthorDesc />
						<ArtDesc />
						<div className="my-8">
							<TransactionHistory />
						</div>
						<LicenseHistory />
						<div className="">
							<ChainInformation isEvent={props?.isEvent} />
						</div>
					</>
				)}
			</div>
		</div>
	);
}

export default ArtDetail;
