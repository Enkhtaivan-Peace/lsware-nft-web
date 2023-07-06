import useArtworkTranslation from "locale/useArtworkTranslation";
import React, { useEffect, useState } from "react";
import useArtDetail from "./useArtDetail";
import useArtwork from "../useArtwork";
import { PieChart } from "react-minimal-pie-chart";
import { useRouter } from "next/router";
import Image from "next/image";
import record from "public/records.svg";
import Table from "Components/ui/table/Table";
import moment from "moment";

function LicenseHistory() {
	const { locale } = useRouter();
	const {
		licenseTransactionsI18,
		nodataI18,
		periodOfUseI18,
		licenseAgreementDateI18,
		allRightsI18,
		unableToApllyI18,
		caseI18
	} = useArtworkTranslation();
	const { contractDocumentsList,  artDetail } = useArtDetail();
	const { getArtRights } = useArtwork();
	const [chartList, setChartList] = useState(null);
	const [lices, setLices] = useState([]);
	const [selected, setSelected] = useState(0);
	const [selectedCode, setSelectedCode] = useState("");
	const rightTableHead = [periodOfUseI18, licenseAgreementDateI18];

	function calcRights(rights) {
		if (rights?.length === 0) return;
		const val = rights?.map((right, idx) => {
			return allRightsI18[rights.code];
		});
		return val;
	}
	const checkRights = (code, index) => {
		setSelected(index);
		setSelectedCode(code);
	};

	useEffect(() => {
		getArtRights().then((res) => {
			const val = calcRights(res);
		});
	}, [locale]);


	useEffect(() => {
		const makeList = () => {
			let arr = [];
			if (contractDocumentsList && contractDocumentsList.length > 0 ) {
				contractDocumentsList?.forEach((el) => {
					el.rights?.forEach((elem) => {
						const item = arr.find((ele) => ele?.name == elem.code);
						const red = Math.floor(Math.random() * 256);
						const green = Math.floor(Math.random() * 256);
						const blue = Math.floor(Math.random() * 256);
						const color =
							elem.code == "reproduction"
								? "#ff9126"
								: elem.code == "publicPerformance"
								? "#fdcc0d"
								: elem.code == "publicTransmission"
								? "#ef4971"
								: elem.code == "publicExhibition"
								? "#705fc9"
								: elem.code == "distribution"
								? "#0e85c8"
								: elem.code == "rental"
								? "#44bed4"
								: elem.code == "derivativeWork"
								? "#3fb048"
								: `rgb(${red}, ${green} , ${blue})`;
						if (!item) {
							arr.push({
								name: elem.code,
								value: 1,
								color: color
							});
						} else {
							const itemIndex = arr.findIndex((ele) => ele?.name == elem.code);
							const num = arr[itemIndex].value;
							arr[itemIndex] = {
								...arr[itemIndex],
								value: num + 1
							};
						}
					});
				});
			}
			setChartList(arr);
		};

		const listHis = () => {
			let arr = [];
			if (contractDocumentsList && contractDocumentsList.length !== 0) {
				contractDocumentsList?.forEach((el) => {
					arr.push({
						agrementDate: moment(new Date(el.contractDate)).format(
							"YYYY-MM-DD"
						),
						period:
							moment(new Date(el.startDate)).format("YYYY-MM-DD") +
							" ~ " +
							moment(new Date(el.endDate)).format("YYYY-MM-DD"),
						code: el.rights[0]?.code || null
					});
				});
				// licenseList?.forEach((el) => {
				// 	el.rights.forEach((right) => {
				// 		arr.push({
				// 			agrementDate: moment(new Date(right.regDate)).format(
				// 				"YYYY-MM-DD"
				// 			),
				// 			period:
				// 				moment(new Date(right.startDate)).format("YYYY-MM-DD") +
				// 				" ~ " +
				// 				moment(new Date(right.endDate)).format("YYYY-MM-DD"),
				// 			code: right.code
				// 		});
				// 	});
				// });
			}
			setLices(arr);
		};
		listHis();
		makeList();
	}, [contractDocumentsList]);

	return (
		<div className="w-full p-[30px] mt-[30px]  rounded-[5px] bg-[#252525]">
			<div className="desc-titleContainer">
				<h1 className="artwork-title">{licenseTransactionsI18}</h1>
			</div>
			<div className="w-full flex pb-4 gap-6 2xl:gap-12 flex-col md:flex-col lg:flex-col xl:flex-col 2xl:flex-row items-stretch">
				{chartList && chartList.length !== 0 ? (
					<div className="w-full lg:w-2/5 h-auto gap-4 flex flex-col xl:flex-row relative">
						<div className="w-full xl:w-1/3 flex-stretch flex items-end">
							<ul className="flex xl:flex-col gap-4 xl:gap-0 flex-wrap">
								{chartList &&
									chartList.map((right, index) => (
										<li
											key={`right-${index}`}
											className="flex items-center gap-2 tracking-[-1px] mb-2 font-[300] text-[#DDDDDD] text-xs">
											<p
												style={{
													backgroundColor: right.color
												}}
												className="w-4 h-4"></p>
											<p className="w-max">
												{allRightsI18[right.name] ==
												"공중송신권(방송권,전송권,디지털음성송신권)"
													? allRightsI18[right.name].split("(")[0].trim()
													: allRightsI18[right.name]}{" "}
												({right.value}
												{caseI18})
											</p>
										</li>
									))}
							</ul>
						</div>
						<div className="w-full sm:w-2/3 mx-auto xl:w-2/3 relative">
							<PieChart
								data={chartList}
								lineWidth={60}
								label={(data) => {
									return `${Math.round(data.dataEntry.percentage)}%`;
								}}
								labelPosition={70}
								labelStyle={{
									fill: "white",
									fontSize: "4px",
									fontWeight: 500,
									fontStyle: "italic",
									fontFamily: "Poppins"
								}}
							/>
						</div>
					</div>
				) : (
					<div className="w-full 2xl:w-[35%] xl:w-full md:w-full lg:w-full h-auto gap-4 flex flex-col xl:flex-row relative">
						<div className="nodata">
							<h1 className="nodata-title">{nodataI18}</h1>
						</div>
					</div>
				)}
				{
					<div className="w-full 2xl:w-4/6 xl:w-full md:w-full sm:w-full">
						<div className="flex items-center flex-wrap font-noto gap-2">
							{artDetail?.rights.length > 0 ? (
								artDetail?.rights.map((right, idx) => (
									<button
										onClick={() => checkRights(right.code, idx)}
										className={`tracking-[-1px] ${
											idx === selected
												? "font-normal text-white border-[#383392] bg-[#383392]"
												: "font-[300] text-[#DDDDDD] border-[#C5C8D2]"
										} rounded-full border py-[3px] px-[17px] text-[14px] text-[#DDD]`}
										key={`right-${idx}`}>
										{allRightsI18[right.code] ===
										"공중송신권(방송권,전송권,디지털음성송신권)"
											? allRightsI18[right.code].split("(")[0].trim()
											: allRightsI18[right.code]}
									</button>
								))
							) : (
								<p className="mt-4 text-lg text-gray-600">{unableToApllyI18}</p>
							)}
						</div>
						<div className="w-full h-[300px] overflow-auto mt-[30px] relative">
							<div className="licenseTable-container">
								<div className="w-1/2 licenseTable">{periodOfUseI18}</div>
								<div className="w-1/2 licenseTable">
									{licenseAgreementDateI18}
								</div>
							</div>
							<Table
								transaction={false}
								cols={rightTableHead}
								rows={lices.filter((el) => el.code == selectedCode)}
							/>
						</div>
					</div>
				}
			</div>
		</div>
	);
}

export default LicenseHistory;
