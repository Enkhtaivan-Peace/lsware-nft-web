import useArtworkTranslation from "locale/useArtworkTranslation";
import React, { useState } from "react";
import descIcon from "public/descIcon.svg";
import Image from "next/image";
import Link from "next/link";
import useEvent from "../useEvent";
import ProjectCategories from "./ProjectCategoriesl";

function ProjectTeamIntroduction() {
	const { productTeamIntroI18, productTeamIntrolinkI18 } =
		useArtworkTranslation();
	const { eventDetail } = useEvent();
	const [tabIndex, setTabIndex] = useState(0);
	const lists = [
		{ value: productTeamIntroI18 },
	];

	return (
		<div className="mt-8 w-full h-full">
			<div className="desc-titleContainer">
				<h1 className="artwork-title">
					<ProjectCategories
						lists={lists}
						tabIndex={tabIndex}
						setTabIndex={setTabIndex}
					/>
				</h1>
			</div>
			<div className="w-full p-6 rounded-xl bg-[#252525]">
				<p className="font-[400]  leading-[28px] mb-2 text-[18px]">
					{eventDetail.teamIntroduction}
				</p>
				<div>
					<Link passHref href={`/events?tabIndex=2`}>
						<a className="gap-2 flex flex-row">
							<div className="flex items-center">
								<Image src={descIcon} alt="descIcon"  />
							</div>
							<span className="font-[500] text-[18px] text-[#FF2681] leading-[26.6px] items-center">
								{productTeamIntrolinkI18}
							</span>
						</a>
					</Link>
				</div>
			</div>
		</div>
	);
}

export default ProjectTeamIntroduction;
