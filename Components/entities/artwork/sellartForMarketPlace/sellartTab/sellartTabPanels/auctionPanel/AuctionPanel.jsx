import React, { useEffect, useState } from "react";
import useArtDetail from "Components/entities/artwork/detail/useArtDetail";
import useMyPageTranslation from "locale/useMypageTranslation";
import EyesWhiteIcon from "public/eyeswhite.png";
import useArtworkTranslation from "locale/useArtworkTranslation";
import { FaWonSign } from "react-icons/fa";
import IC_CALENDAR from "public/IC_CALEDAR.png";
import TextField from "@mui/material/TextField";
import chatIcon from "public/chatIcon.svg";
import matic_logo_white from "public/matic-logo-white.png";
import dayjs from "dayjs";
import { LocalizationProvider, DateTimePicker } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";

import Checkbox from "Components/ui/checkbox/Checkbox";
import Image from "next/image";
import useSellart from "../../../useSellart";
import DisplayAuctionBtn from "./DisplayAuctionBtn";
import useCurrency from "common/metamask/useCurrency";
import DateTimePickerIcon from "public/dateTimePicker.svg";
import moment from "moment";
import "dayjs/locale/ko";

import { useRouter } from "next/router";

let currentDate = new Date();
let dateNow = currentDate;
if (currentDate.getMinutes() > 30) {
	dateNow.setTime(dateNow.getTime() + 3600000);
	dateNow.setMinutes(0);
} else {
	dateNow.setMinutes(30);
}
let endNow = new Date(dateNow.getTime() + 3600 * 1000 * 24);

function AuctionPanel() {
	const { locale } = useRouter();
	const dayMils = 86400000;
	const { method_paymentI18 } = useMyPageTranslation();
	const [startDate, setStartDate] = useState(dayjs(dateNow));
	const [endDate, setEndDate] = useState(dayjs(endNow));

	const [error, setError] = useState({ nonPrice: false, nonChecked: false });
	const {
		startingPriceI18,
		plsEnterSellingPriceI18,
		salesPeriodSettingI18,
		noticeI18,
		noticeTextLi1I18,
		noticeTextLi2I18,
		noticeTextLi3I18,
		noticeTextLi4I18,
		noticeTextLi5I18,
		noticeTextLi6I18,
		noticeTextLi7I18,
		agreeI18,
		plsAgreeTermsI18,
		commissionI18,
		salesCommissionI18,
		creatorRoyaltyI18,
		resaleFeeI18
	} = useArtworkTranslation();
	const { artDetail } = useArtDetail();
	const {
		auctionState,
		setAuctionState,
		addAuction,
		resetSellartContext,
		generatedFees
	} = useSellart();

	const { toWon, toWei, toEthers, excreptWon } = useCurrency();
	const [convertedCurrency, setConvertedCurrency] = useState(null);
	const [startDayDiff, setStartDayDiff] = useState(0);
	const [startDt, setStartDt] = useState(moment());
	const [endDayDiff, setEndDayDiff] = useState(0);
	const [isEndDate, setIsEndDate] = useState(false);
	const [startIsDefaultValue, setStartDateDefaultValue] = useState(0);

	async function handlePrice(e) {
		if(+e.target.value >= 0){
			setAuctionState((prev) => ({
				...prev,
				startingPrice: e.target.value
			}))
		}
	}
	async function handleDate1(newValue) {
		setAuctionState((prev) => ({ ...prev, startDate: newValue }));
	}
	async function handleDate2(newValue) {
		setAuctionState((prev) => ({ ...prev, endDate: newValue }));
	}
	async function handleAllow() {
		setAuctionState((prev) => ({ ...prev, isAllow: !prev.isAllow }));
	}
	async function handleSubmit() {
		try {
			if (!auctionState.startingPrice || auctionState.startingPrice <= 0) {
				alert("check the price");
				return;
			}
			await addAuction(artDetail);
		} catch (e) {
			console.error(e);
		}
	}

	const weiCurrency = toWei(auctionState.startingPrice);

	useEffect(() => {
		toWon(weiCurrency, artDetail?.currency).then((res) =>
			setConvertedCurrency(res)
		);
	}, [auctionState.startingPrice]);

	useEffect(() => {
		const stDate = moment(auctionState?.startDate?.$d);
		const nowDateStr = moment().format("YYYY-MM-DD");
		const startDateStr = stDate.format("YYYY-MM-DD");
		setStartDt(stDate);

		if (nowDateStr === startDateStr) {
			setStartDayDiff(0);
		} else {
			setStartDayDiff(1);
		}
	}, [auctionState?.startDate]);

	useEffect(() => {
		const nowDateStr = moment(auctionState?.startDate.$d).format("YYYY-MM-DD");
		const endDateStr = moment(auctionState?.endDate.$d)
			.subtract(1, "d")
			.format("YYYY-MM-DD");
		const maxDate = moment(auctionState?.startDate.$d)
			.add(14, "d")
			.format("YYYY-MM-DD");
		if (maxDate === endDateStr) {
			setIsEndDate(true);
		} else {
			setIsEndDate(false);
		}

		if (nowDateStr === endDateStr) {
			setEndDayDiff(0);
		} else {
			setEndDayDiff(1);
		}
	}, [auctionState?.endDate, auctionState?.startDate]);

	//didMount
	useEffect(() => {
		if (artDetail?.isAuction && artDetail?.auction) {
			setAuctionState((prev) => ({
				...prev,
				startingPrice: toEthers(artDetail.auction.price),
				startDate: artDetail.auction.startDate,
				endDate: artDetail.auction.endDate
			}));
		}
		return () => resetSellartContext();
	}, []);

	return (
		<div className="w-full font-noto pb-[141px]">
			<div className="relative">
				<div className="w-full">
					<div className="w-full px-2 sm:px-0 border-y-[1px] border-[#353535] flex flex-col sm:flex-row items-start sm:items-center flex-wrap py-[15px]">
						<div className="sm:w-1/4 flex items-center">
							<h1 className="lg:ml-4 ml-2 text-[16px] md:text-[18px] text-[#fff] font-[400]">
								{method_paymentI18}
							</h1>
						</div>
						<div className="pb-2 sm:pb-0 w-full sm:w-3/4 flex">
							{artDetail?.currency === "MATIC" ? (
								<div className="bg-[#6319FF] cursor-pointer flex items-center rounded-md py-[13px] px-[20px] mr-3 text-[#fff] text-[18px] font-[500]">
									<span className="w-[17px] h-[17px] flex justify-center items-center">
										<Image src={matic_logo_white} alt=""  />
									</span>
									<p className="text-white  text-[18px] font-[600] ml-2">
										MATIC
									</p>
								</div>
							) : (
								<div className="bg-[#606d92] cursor-pointer flex items-center rounded-md py-2.5 px-4 text-[#000] border text-[16px] font-[600]">
									<span className=" flex justify-center items-center">
										<Image  src={EyesWhiteIcon} alt="" />
									</span>
									<p className="text-white  text-[18px] font-[600] ml-2">
										EYES
									</p>
								</div>
							)}
						</div>
					</div>
					<div className="w-full border-b-[1px] border-[#353535] flex flex-col sm:flex-row items-start sm:items-center flex-wrap py-[15px]">
						<div className="sm:w-1/4 flex items-center">
							<h1 className="lg:ml-4 ml-2 text-[16px] md:text-[18px] tracking-[-1px] text-[#fff] font-[400]">
								{salesPeriodSettingI18}
							</h1>
						</div>
						<div className="w-full pb-2 sm:pb-0 sm:w-3/4 flex">
							<div className="flex flex-col">
								<div className="auction w-full sm:w-4/6 flex items-center gap-1">
									<LocalizationProvider
										dateAdapter={AdapterDayjs}
										adapterLocale={locale}>
										<DateTimePicker
											hideCalendarIcon={true}
											disablePast
											value={auctionState?.startDate}
											inputProps={{ readOnly: true, shrink: true }}
											onChange={handleDate1}
											minutesStep={30}
											{...(startDayDiff === 0 && {
												minTime:
													new Date().getMinutes() > 30 &&
													startIsDefaultValue == 0
														? moment(
																new Date(
																	new Date(moment().add(1, "hours")).setMinutes(
																		0
																	)
																)
														  )
														: moment()
											})}
											inputFormat="YYYY-MM-DD ddd HH:mm"
											renderInput={(params) => {
												let a = params?.inputProps?.value || new Date();
												return (
													<>
														<div className="relative">
															<span className=" absolute top-1/2 -translate-y-1/2 right-[13px] mt-[1.75px]">
																<Image
																	className="w-full h-full"
																	src={DateTimePickerIcon}
																	alt="DateTimePickerIcon
																	"
																/>
															</span>
															<TextField
																{...params}
																sx={{
																	width: "206px",
																	paddingLeft: "0px !important",
																	fontSize: "16px"
																}}
															/>
														</div>
													</>
												);
											}}
										/>
									</LocalizationProvider>
									<span className="px-1">~</span>
									<LocalizationProvider
										dateAdapter={AdapterDayjs}
										adapterLocale={locale}>
										<DateTimePicker
											value={auctionState?.endDate}
											inputProps={{ readOnly: true }}
											InputProps={{ shrink: true }}
											onChange={handleDate2}
											defaultValue="00:00"
											minDate={new Date(startDate).setDate(startDate?.$D + 1)}
											maxDate={new Date(startDate).setDate(startDate?.$D + 15)}
											inputFormat="YYYY-MM-DD ddd HH:mm"
											minutesStep={30}
											{...(endDayDiff === 0 && { minTime: startDt })}
											{...(isEndDate && { maxTime: startDt })}
											renderInput={(params) => {
												let a = params?.inputProps?.value || new Date();
												return (
													<>
														<div className=" relative ">
															<span className=" absolute top-1/2 -translate-y-1/2 right-[13px] mt-[1.75px]">
																<Image
																	className="w-full h-full"
																	src={DateTimePickerIcon}
																	alt="DateTimePickerIcon"
																	
																/>
															</span>
															<TextField
																{...params}
																sx={{
																	width: "206px",
																	paddingLeft: "0px !important",
																	fontSize: "16px"
																}}
															/>
														</div>
													</>
												);
											}}
										/>
									</LocalizationProvider>
								</div>
								<div className="flex flex-row mt-[10px] text-[#9887FF] text-[14px] gap-1">
									<div>
										<Image src={chatIcon} alt=""  />
									</div>
									<div>설정 가능한 최대 판매 기간은 15일입니다.</div>
								</div>
							</div>
						</div>
					</div>
					<div className="w-full border-b-[1px] px-2 sm:px-0 border-[#353535] flex flex-col sm:flex-row items-start sm:items-center flex-wrap py-[15px]">
						<div className="sm:w-1/4 flex items-center">
							<h1 className="lg:ml-4 ml-2 text-[16px] md:text-[18px] text-[#fff] font-[400]">
								{startingPriceI18}
							</h1>
						</div>
						<div className="w-full pb-2 sm:pb-0 sm:w-3/4 flex">
							<div className="md:w-12/12 flex items-center">
								<input
									type="number"
									onChange={handlePrice}
									value={auctionState.startingPrice || ""}
									className={`${
										true ? "border-[#FB3873]" : ""
									} rounded-md py-[11px] pr-[70px] pl-[15px] border-[1px] border-[#C2C2C2] bg-black text-[15px] font-300`}
									inputMode="numeric"
									placeholder={plsEnterSellingPriceI18}
									pattern="[0-9]+"
								/>
								<p className="text-[18px] text-[#DDDDDD] font-[400] mx-[10px]">
									{artDetail?.currency === "MATIC" ? "MATIC" : "EYES"}
								</p>
								{/*<div className="flex items-center text-[#666]">
                  { excreptWon(convertedCurrency) }
                  <FaWonSign />
                </div>*/}
							</div>
							<div className="md:w-4/12 flex py-2 px-2">
								{auctionState.startingPrice == "" && (
									<p className="text-[#FB3873]">{plsEnterSellingPriceI18}</p>
								)}
							</div>
						</div>
					</div>
				</div>
				<div className="w-full rounded-[10px] mt-[20px]">
					<div className="w-full">
						<div className="mb-[11px] lg:ml-4 ml-2">
							<h1 className="text-[16px] lg:text-[18px] text-[#fff] font-[400]">
								{noticeI18}
							</h1>
						</div>
						<div className="w-full bg-[#2F2E39] rounded-[10px]">
							<ul className="text-[16px] text-[#DDDDDD] font-[300] p-[20px] tracking-[-1px] leading-[28px]">
								<li>{noticeTextLi1I18}</li>
								<li>{noticeTextLi2I18}</li>
								<li>{noticeTextLi3I18}</li>
								<li>{noticeTextLi4I18}</li>
								<li>{noticeTextLi5I18}</li>
								<li>{noticeTextLi6I18}</li>
								<li>{noticeTextLi7I18}</li>
							</ul>
						</div>
					</div>
				</div>
				<div className="flex items-center justify-end mt-4">
					<label
						htmlFor="checkbox"
						className="inline-flex pointer items-center">
						<Checkbox
							id="checkbox"
							onClick={handleAllow}
							checked={auctionState.isAllow}
						/>
						<p
							htmlFor="checkbox"
							className="ml-[4px] mr-[10px] text-[16px] font-[350]">
							{agreeI18}
						</p>
						{/* {!auctionState.isAllow && (
              <p className="text-[#FB3873]">{plsAgreeTermsI18}</p>
            )}
           */}
					</label>
				</div>
			</div>
			{generatedFees && (
				<div className="w-full mt-8 text-[#333]">
					<h1 className="text-[20px] text-white font-[700]">{commissionI18}</h1>
					<div className="flex items-center justify-between py-3 border-b border-[#353535] text-white text-[18px] font-[400]">
						{artDetail?.resale ? (
							<>
								<p>{resaleFeeI18}</p>
								<p>{generatedFees?.resaleFee?.percent}%</p>
							</>
						) : (
							<>
								<p>{salesCommissionI18}</p>
								<p>{generatedFees?.saleFee?.percent}%</p>
							</>
						)}
					</div>
					<div className="flex items-center justify-between py-3 border-b border-[#353535] text-white text-[18px] font-[400]">
						<p>{creatorRoyaltyI18}</p>
						<p>{artDetail?.royalty}%</p>
					</div>
				</div>
			)}
			<div className="w-full flex flex-col items-center justify-center mt-12">
				<DisplayAuctionBtn
					mintStatus={artDetail?.mintStatus}
					handleSubmit={handleSubmit}
				/>
			</div>
		</div>
	);
}

export default AuctionPanel;
