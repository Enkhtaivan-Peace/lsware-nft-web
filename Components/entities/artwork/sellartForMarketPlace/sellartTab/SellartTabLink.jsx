import React from 'react'
import CheckIcon from "public/ic_corr.png";
import useTab from 'Components/ui/tab/useTab';
import Image from 'next/image';

function SellartTabLink(props) {
    const { text, subText, linkId, disabled } = props
    const { activeTabId, setActiveTabId } = useTab()
    const isActive = linkId === activeTabId

    return (
        <button
            disabled={disabled}
            onClick={() => setActiveTabId(linkId)}
            className={`${isActive ? "bg-[#FB3873] border-[#FB3873]" : "bg-[#282828] border-[#282828]"} w-1/2 py-[38px] rounded-[20px] ${disabled ? 'bg-gray-300 cursor-not-allowed' : ''}`}>
            <div className="flex justify-center items-center mb-[10px]">
                <h1 className={`text-white lg:text-[24px] text-[18px] tracking-[-1px] leading-[30px] md:leading-[40px] font-[700]`}>
                    {text}
                </h1>
            </div>
            <p className={`text-[#fff] lg:text-[18px] text-[16px] tracking-[-1px] leading-[20px] md:leading-[22px] font-[400]`}>
                {subText}
            </p>
        </button>
    )
}

export default SellartTabLink