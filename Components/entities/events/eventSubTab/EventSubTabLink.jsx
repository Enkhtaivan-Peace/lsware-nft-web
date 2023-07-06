import useTab from 'Components/ui/tab/useTab';
import React from 'react'

function EventSubTabLink(props) {
    const { value, id, handleClick } = props
    const { activeTabId, setActiveTabId } = useTab()
    const isActive = id === activeTabId
   
    function onClick() {
        setActiveTabId(id)
        handleClick(id)
    }
  return (
    <li>
		<button onClick={onClick} className={`lg:text-lg ${ isActive ? "border-[#4E4E4E] text-white bg-[#4E4E4E]" : "border-[#ABABAB] text-[#ABABAB]"} cursor-pointer text-[16px] border rounded-full px-4 py-1`}
        >
			{value}
	    </button>
	</li>
  )
}

export default EventSubTabLink