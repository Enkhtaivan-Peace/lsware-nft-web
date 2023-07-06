import useArtworkTranslation from "locale/useArtworkTranslation";
import React from "react";
import { tamtamNftAddress } from "common/metamask/blockchain/constant.mjs";
import useArtDetail from "./useArtDetail";
import { ethers } from "ethers";
import EditRowForChainInfo from "Components/ui/table/EditRowForChainInfo";

function ChainInformation({ isEvent }) {
	const { chainInfoI18 } = useArtworkTranslation();
	const { artDetail } = useArtDetail();
	// const { convertIntoBigNumber } = useCurrency()
	// const converted = convertIntoBigNumber(artDetail?.tokenId)
	return (
		<div className="w-full rounded-[5px] bg-[#252525] overflow-hidden pt-[30px] mt-[30px]">
			{!isEvent && (
				<h1 className="text-[22px] font-[500] text-[#fff]  pl-[30px]">
					{chainInfoI18}
				</h1>
			)}

		<div className="w-full flex flex-col gap-1 p-[30px] pt-[27px]">
		<EditRowForChainInfo title="BlockChain:" bordert={true}>
			<div className="w-full custom-row-value-top">
			<p className="font-[400]" style={{ color: '#ddd' }}>
				{artDetail?.mintStatus === "MINTED" ? "Polygon" : "X"}
			</p>
			</div>
		</EditRowForChainInfo>
		<EditRowForChainInfo title="Contract:">
			<a
			href={`${process.env.polygonscanUrl}/address/${tamtamNftAddress}`}
			target="_blank"
			rel="noopener noreferrer"
			>
			<p className="font-[400] truncate no-underline" style={{ color: '#ddd' }}>
				{artDetail?.mintStatus === "MINTED" ? tamtamNftAddress : "X"}
			</p>
			</a>
		</EditRowForChainInfo>
		<EditRowForChainInfo title="TokenID:">
			<p className="font-[400] " style={{ color: '#ddd' }}>
			{artDetail?.mintStatus === "MINTED"
				? artDetail?.tokenId
				? ethers.BigNumber.from(artDetail?.tokenId.toString())._hex.slice(0, 4)
				: "X"
				: "X"}
			</p>
		</EditRowForChainInfo>
		<EditRowForChainInfo title="Transaction hash:">
			<a
			href={`${process.env.polygonscanUrl}/tx/${artDetail?.nftContractAddress}`}
			target="_blank"
			rel="noopener noreferrer"
			>
			<p className="font-[400] truncate  no-underline" style={{ color: '#ddd' }}>
				{artDetail?.mintStatus === "MINTED" ? artDetail?.nftContractAddress : "X"}
			</p>
			</a>
		</EditRowForChainInfo>
		</div>

		</div>
	);
}

export default ChainInformation;
