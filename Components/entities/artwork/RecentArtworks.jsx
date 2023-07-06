/**
 * @createdBy duka 6/22
 */
import React from "react";
import Image from "next/image";
import circle from "public/circles.png";
import pinkCircle from "public/pinkCircles.png";
import MainEventBanner from "../banner/MainEventBanner";

function RecentArtworks() {
	return (
		<div className="w-full flex flex-col gap-[80px] lg:min-h-screen lg:max-h-screen font-open text-center pt-[80px] lg:pt-[320px] relative mb-[200px] md:mb-[400px]">
			<div className="absolute lg:bottom-[-320px] md:bottom-[50px] bottom-[150px] right-0">
				<div className="relative min-w-screen w-screen">
					<Image  src={circle} alt="" />
				</div>
			</div>
			<div
				className="absolute lg:bottom-[-680px] md:bottom-[-440px] bottom-[10px] lg:right-[0px]"
				style={{ zIndex: "3" }}>
				<Image  src={pinkCircle} alt="" />
			</div>
			<h1 className="title mb-[60px] xl:mb-[124px]">EVENT</h1>
			<MainEventBanner />
			<div
				className="absolute bottom-[-250px] left-[150px] h-[61px] w-[60px] bg-no-repeat bg-center "
				style={{
					backgroundImage: "url('/star3.png')"
				}}></div>
		</div>
	);
}

export default RecentArtworks;
