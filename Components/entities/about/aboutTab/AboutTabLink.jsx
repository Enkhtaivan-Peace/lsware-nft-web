import useTab from 'Components/ui/tab/useTab'
import React from 'react'

function AboutTabLink(props) {
    const { category, id } = props
    const { activeTabId, setActiveTabId } = useTab()
    const isActive = id === activeTabId
    
  return (
    <button 
        onClick={() => setActiveTabId(id) } 
        className={`w-full text-center py-[18px] ${isActive ? 'bg-[#FB3873]': 'bg-[#252525]'}`}
    >
        {category}
    </button>
  )
}

export default AboutTabLink