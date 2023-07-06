import useTab from 'Components/ui/tab/useTab'
import React from 'react'

function EventTabLink(props) {
    const { index, title } = props
    const { activeTabId, setActiveTabId } = useTab()
    const isActive = index === activeTabId
  return (
    <div
			onClick={() => setActiveTabId(index)}
			className={`flex border-b-2 border-[#5C5C5C] font-[500] cursor-pointer lg:p-6 p-2 lg:mt-0 mt-4 justify-center w-full lg:text-[20px] text-[16px] ${ isActive ? "border-b-[#ABABAB] text-[#ABABAB]" : "text-[#5C5C5C]"}`}
    >
			<span>{title}</span>
		</div>	
  )
}

export default EventTabLink