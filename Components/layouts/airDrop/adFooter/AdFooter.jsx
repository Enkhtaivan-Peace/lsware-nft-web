import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import React from "react";
import useArtworkTranslation from "locale/useArtworkTranslation";
import useCommonTranslation from "locale/useCommonTranslation";
import whiteLogo from "public/whiteLogo.svg";

function AdFooter() {
	const { push } = useRouter();
	const { footerBtnI18 } = useArtworkTranslation();
	const { footerTexts } = useCommonTranslation();
	return (
		<footer className="relative z-100 bg-black text-[#DDDDDD] pt-[52px] pb-[60px] px-[20px] md:px-[30px] md:pb-[60px] text-[15px] leading-[22px] tracking-tight">
			<div className="flex justify-between lg:flex-row flex-col">
				<div className="flex flex-col md:flex-row md:items-center gap-[18px] lg:mb-0 mb-4">
					<div className="relative">	
						<Image
							onClick={() => push("/")}
							src={whiteLogo}
							width={155}
							height={40}
							alt="tamtam-footer-logo"
							
						/>
					</div>
					<p className=" font-[500] text-[15px] tracking-[-0.225px]">
						저작권 블록체인, 저작권 이용허락 거래 NFT 플랫폼 탐탐(TAMTAM)
					</p>
				</div>
				<div className="hidden md:flex items-center">
				<Link href="https://docs.google.com/forms/d/e/1FAIpQLSe9PRVUDMqaTOrlwDf5L67qyh6-dWYF4dhOgSdnQ05HCbKiLg/viewform" passHref>
					<a target="_blank">
						<button className=" bg-black text-center text-[#fff] border border-[#fff] rounded-full w-[200px] py-[4px] px-[4px]">
							🚀 탐탐작가 신청하기
						</button>
					</a>
				</Link>
				</div> 
			</div>
			<div className="flex flex-col-reverse md:flex-row items-start md:justify-between md:items-center mt-6 md:mt-[87px] custom-border-for-footer ">
				<div>	
					<ul className="flex flex-row gap-2 sm:gap-[64px] md:py-[16px] font-bold mb-[20px] md:mb-[0px]">
						<li>
							<Link href={"/serviceInfo/terms-of-use"} passHref>
								<a target="_blank" className="text-[#DDD] text-[11px] md:text-[15px]">{footerTexts.termsOfService}</a>
							</Link>
						</li>
						<div className="text-[#4E4E4E]  md:hidden">|</div>
						<li>
							<Link href={"/serviceInfo/privacy-policy"} passHref>
								<a target="_blank" className="text-[#DDD] text-[11px] md:text-[15px]">{footerTexts.privacyPolicy}</a>
							</Link>
						</li>
						<div className="text-[#4E4E4E]  md:hidden">|</div>
						<li>
							<Link href={"/notice"} passHref>
								<a target="_blank" className="text-[#DDD] text-[11px] md:text-[15px]">{footerTexts.Notice}</a>
							</Link>
						</li>
					</ul>
				</div>
				<div className="flex items-center gap-2">
					<Link href={"https://www.instagram.com/tamtam_artncity/"} passHref>
						<a target="_blank">
							<Image
								src={"/insta.svg"}
								width={24}
								height={24}
								alt="instagram-tamtam"
							/>
						</a>
					</Link>
					<Link href={"https://blog.naver.com/tamtam_art"} passHref>
						<a target="_blank">
							<Image
								
								src={"/naver-logo.svg"}
								width={20}
								height={20}
								alt="naver-tamt am"
							/>
						</a>
					</Link>
				</div>
			</div>
			<div className="mt-3">
				<p className="hidden md:block font-[350] text-[15px] text-[#FFF] font-noto ">
					TAMTAM의 원활한 서비스 제공을 위해 Chrome 브라우저 사용을 권장합니다.
					(Internet Explorer 등 메타마스크를 지원하지 않는 브라우저에서는 TAMTAM
					서비스 이용이 불가능합니다)
				</p>
			</div>
			<div className="inline md:flex flex-col gap-3 md:flex-row md:justify-between text-[#999999] mt-3 tracking-[-0.15px] md:tracking-normal">
				<ul className="inline md:flex flex-col gap-3 md:flex-row md:gap-6 text-[10px] md:text-[15px]">
					<li className="inline md:block">EYES Protocol / 엘에스웨어(주)</li><div className="text[#999] text-[10px] inline md:hidden">|</div>
					<li className="inline md:block">대표자명 : 김민수</li><div className="text[#999] text-[10px] inline md:hidden">|</div>
					<li className="inline md:block">
						서울특별시 금천구 서부샛길 606(가산동 543-1) 대성디폴리스A동 18층
					</li><div className="text[#999] inline md:hidden">|</div>
					<li className="inline md:block">대표전화 : 02-6919-0322</li><div className="text[#999] text-[10px] inline md:hidden">|</div>
					<li className="inline md:block">사업자등록번호 : 113-81-96801</li>
				</ul><div className="text[#999] text-[10px] inline md:hidden">|</div>
				<p className="md:block inline font-[500] text-[10px] md:text-[15px] tracking-[-0.225px] text-[#999]">Copyright EYES Protocol All rights reserved</p>
			</div>
		</footer>
	);
}

export default AdFooter;
