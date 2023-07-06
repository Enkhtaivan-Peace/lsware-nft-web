import React from 'react'
import { useRouter } from "next/router";
import Link from "next/link";
import Image from "next/image";

function LanguageSwitcher() {
	const { locale, asPath } = useRouter();

  return (
    <Link href={asPath} locale={locale === "ko" ? "en" : "ko"}>
		<a className="flex gap-1 justify-center">
			<div className="w-[13px] h-[13px]">
				<Image  src={"/globe.svg"} width={13} height={13} alt="globe" />
			</div>
			<h4 className="text-[15px] text-[#969696] font-noto font-[500]">
				{locale === "ko" ? "KOR" : "ENG"}
			</h4>
		</a>
	</Link>
  )
}

export default LanguageSwitcher