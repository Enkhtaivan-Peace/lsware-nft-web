import Image from "next/image";
import shape1 from "public/Shape1.svg";
import shape2 from "public/Shape2.svg";
import shape3 from "public/Shape3.svg";

const RecommendedCard = () => {
	return (
		<>
			<div
				className="w-full px-4 md:px-0 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-3 gap-6 relative "
				style={{ zIndex: "3" }}>
				<div className="h-full upper-layer min-w-[328px] md:rounded-[32px] rounded-[5px] min-h-[103px] md:min-h-[475px] 2xl:w-[450px] overflow-hidden">
					<div className="md:p-[79px_40px_50px_40px] p-[15px_0px_15px_22px] flex flex-col items-start h-full gap-[5px]">
						<div className="flex gap-[7px]">
							<div className="lg:w-[100px] d-none none lg:h-[100px] md:w-[80px] md:h-[80px] md:mb-[55px] w-[14.028px] h-[13.958px] glow-1 ">
								<Image src={shape1} alt="" className="hidden"  />
							</div>
							<h1 className="tamtamValueHeader md:hidden w-full lg:max-w-3/4  text-[15px] font-inter">
							작가와 직접 맺는 라이선스 계약
							</h1>
						</div>

						<h1 className="tamtamValueHeader hidden md:block w-full lg:max-w-3/4 mb-5 font-inter">
							작가와 직접 맺는
							<br />라이선스 계약
						</h1>
						<p
							className="lg:text-[18px] text-[12px] font-[350] font-noto tracking-tight"
							style={{ color: "rgba(255, 255, 255, 0.6)", fontWeight: "350", lineHeight: "160%" }}>
							저작권 라이선스 거래부터, 계약 관리까지! <br /> 표준 계약서로 안전한
							NFT 저작권 거래와 함께<br /> 추가 수익을 창출할 수 있어요.
						</p>
					</div>
				</div>
				<div className=" h-full upper-layer min-w-[328px] md:rounded-[32px] rounded-[5px] min-h-[103px] md:min-h-[475px] 2xl:w-[450px] overflow-hidden">
					<div className="md:p-[79px_40px_50px_40px] p-[15px_0px_15px_22px] flex flex-col items-start h-full gap-[5px]">
						<div className="flex gap-[7px]">
							<div className="lg:w-[100px] d-none none lg:h-[100px] md:w-[80px] md:h-[80px] md:mb-[55px] w-[14.028px] h-[13.958px] glow-2">
								<Image src={shape2} alt="" className="hidden"  />
							</div>
							<h1 className="tamtamValueHeader md:hidden w-full lg:max-w-3/4  text-[15px] font-inter">
								청년 신진 작가 인큐베이팅 플랫폼
							</h1>	
						</div>
						<h1 className="tamtamValueHeader hidden md:block w-full lg:max-w-3/4 mb-5 font-inter">
							청년 신진 작가
							<br />인큐베이팅 플랫폼
						</h1>
						<p
							className="lg:text-[18px] text-[12px] font-[350px] font-noto"
							style={{ color: "rgba(255, 255, 255, 0.6)", fontWeight: "350", lineHeight: "160%" }}>
							나의 첫 NFT 제작은 탐탐에서부터, <br />탐탐에서 작품 큐레이팅과 탐탐
							크리에이터 <br className="hidden md:block"/> 베네핏의 <br className="md:hidden" /> 기회를 누려보세요
						</p>
					</div>
				</div>
				<div className="h-full upper-layer min-w-[328px] md:rounded-[32px] rounded-[5px] min-h-[103px] md:min-h-[475px] 2xl:w-[450px] overflow-hidden">
					<div className="md:p-[79px_40px_50px_40px] p-[15px_0px_15px_22px] flex flex-col items-start h-full gap-[5px]">
						<div className="flex gap-[7px]">
							<div className="lg:w-[100px] d-none none lg:h-[100px] md:w-[80px] md:h-[80px] md:mb-[55px] w-[14.028px] h-[13.958px] glow-3">
								<Image  src={shape3} alt="" className="hidden" />
							</div>
							<h1 className="tamtamValueHeader md:hidden w-full lg:max-w-3/4  text-[15px] font-inter">
								스마트 컨트랙트를 통한 안전한 NFT 소유권 거래
							</h1>
						</div>
						<h1 className="tamtamValueHeader hidden md:block w-full lg:max-w-3/4 mb-5 font-inter">
								스마트 컨트랙트를 통한
								<br />안전한 NFT 소유권 거래
						</h1>
						<p
							className="lg:text-[18px] text-[12px] font-[350px] font-noto tracking-tight "
							style={{ color: "rgba(255, 255, 255, 0.6)", fontWeight: "350", lineHeight: "160%" }}>
							도용된 NFT와 저작권 침해 걱정은 그만! <br /> 소유권과 저작권 검증을
							완료된 탐탐 크리에이터의 작품을 <br className="md:hidden" /> 안심하고 거래해 보세요.
						</p>
					</div>
				</div>
				{/* <div
					className="w-full  px-4 md:px-0 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-3 gap-6 absolute left-0 top-0 right-0  "
					style={{ zIndex: "3" }}>
					<div className=" h-full min-h-[400px] md:min-h-[475px]">
						<div className="p-[79px_40px_50px_40px]  flex flex-col  justify-between items-start  h-full">
							<div className="lg:w-[100px] lg:h-[100px] w-[80px] h-[80px] mb-[20px]">
								<Image src={shape1} alt="" />
							</div>
							<h1 className="tamtamValueHeader max-w-3/4 h-full ">
								작가와 직접 맺는 라이선스 계약
							</h1>
							<p
								className="lg:text-[18px] text-[14px] font-[350px] lg:pr-12"
								style={{ color: "rgba(255, 255, 255, 0.6)" }}>
								저작권 라이선스 거래부터, 계약 관리까지! 표준 계약서로 안전한
								NFT 저작권 거래와 함께 추가 수익을 창출할 수 있어요.
							</p>
						</div>
					</div>
					<div className=" h-fullx min-h-[400px] md:min-h-[475px]">
						<div className="p-[79px_40px_50px_40px]  flex flex-col  justify-between items-start  h-full">
							<div className="lg:w-[100px] lg:h-[100px] w-[80px] h-[80px] mb-[20px]">
								<Image src={shape2} alt="" />
							</div>
							<h1 className="tamtamValueHeader max-w-3/4 h-full ">
								청년 신진 작가 인큐베이팅 플랫폼
							</h1>
							<p
								className="lg:text-[18px] text-[14px] font-[350px] lg:pr-12"
								style={{ color: "rgba(255, 255, 255, 0.6)" }}>
								나의 첫 NFT 제작은 탐탐에서부터, 탐탐에서 작품 큐레이팅과 탐탐
								크리에이터 베네핏의 기회를 누려보세요
							</p>
						</div>
					</div>
					<div className=" h-full min-h-[400px] md:min-h-[475px]">
						<div className="p-[79px_40px_50px_40px]  flex flex-col  justify-between items-start h-full">
							<div className="lg:w-[100px] lg:h-[100px] w-[80px] h-[80px] mb-[20px]">
								<Image src={shape3} alt="" />
							</div>
							<h1 className="tamtamValueHeader max-w-3/4 h-full  ">
								스마트 컨트랙트를 통한 안전한 NFT 소유권 거래
							</h1>
							<p
								className="lg:text-[18px] text-[14px] font-[350px] lg:pr-12"
								style={{ color: "rgba(255, 255, 255, 0.6)" }}>
								도용된 NFT와 저작권 침해 걱정은 그만! 소유권과 저작권 검증을
								완료된 탐탐 크리에이터의 작품을 안심하고 거래해 보세요.
							</p>
						</div>
					</div>
				</div>
				<div
					className="w-full px-4 md:px-0 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-3 gap-6 absolute left-0 top-0 right-0 left-0 "
					style={{ zIndex: "3" }}>
					<div className=" h-full  min-h-[400px] md:min-h-[475px]">
						<div className="p-[79px_40px_50px_40px]  flex flex-col  justify-between items-start   h-full">
							<div className="lg:w-[100px] lg:h-[100px] w-[80px] h-[80px] mb-[20px]">
								<Image src={shape1} alt="" />
							</div>
							<h1 className="tamtamValueHeader max-w-3/4 h-full font-inter">
								작가와 직접 맺는 라이선스 계약 
							</h1>
							<p
								className="lg:text-[18px] text-[14px] font-[350px] lg:pr-12"
								style={{ color: "rgba(255, 255, 255, 0.6)" }}>
								저작권 라이선스 거래부터, 계약 관리까지! 표준 계약서로 안전한
								NFT 저작권 거래와 함께 추가 수익을 창출할 수 있어요.
							</p>
						</div>
					</div>
					<div className=" h-full  min-h-[400px] md:min-h-[475px]">
						<div className="p-[79px_40px_50px_40px]  flex flex-col  justify-between items-start  h-full">
							<div className="lg:w-[100px] lg:h-[100px] w-[80px] h-[80px] mb-[20px]">
								<Image src={shape2} alt="" />
							</div>
							<h1 className="tamtamValueHeader max-w-3/4 h-full ">
								청년 신진 작가 인큐베이팅 플랫폼
							</h1>
							<p
								className="lg:text-[18px] text-[14px] font-[350px] lg:pr-12"
								style={{ color: "rgba(255, 255, 255, 0.6)" }}>
								나의 첫 NFT 제작은 탐탐에서부터, 탐탐에서 작품 큐레이팅과 탐탐
								크리에이터 베네핏의 기회를 누려보세요
							</p>
						</div>
					</div>
					<div className=" h-full  min-h-[400px] md:min-h-[475px]">
						<div className="p-[79px_40px_50px_40px]  flex flex-col  justify-between items-start  h-full">
							<div className="lg:w-[100px] lg:h-[100px] w-[80px] h-[80px] mb-[20px]">
								<Image src={shape3} alt="" />
							</div>
							<h1 className={`tamtamValueHeader max-w-3/4 h-full `}>
								스마트 컨트랙트를 통한 안전한 NFT 소유권 거래
							</h1>
							<p
								className="lg:text-[18px] text-[14px] font-[350px] lg:pr-12"
								style={{ color: "rgba(255, 255, 255, 0.6)" }}>
								도용된 NFT와 저작권 침해 걱정은 그만! 소유권과 저작권 검증을
								완료된 탐탐 크리에이터의 작품을 안심하고 거래해 보세요.
							</p>
						</div>
					</div>
				</div> */}
				<div
					className="absolute bottom-[-50px] right-[-150px] h-[61px] w-[60px] bg-no-repeat bg-center "
					style={{
						backgroundImage: "url('/star2.png')"
					}}>
				</div>
			</div>
		</>
	);
};

export default RecommendedCard;
