import React from 'react'
import PopupHeader from 'Components/ui/popup/popupMaterials/PopupHeader'
function LicenseBigTitle({text }) {
  return (
    <div className="flex items-center gap-[7px] pb-3 border-b border-[#DDD] capitalize ">
		<div className="w-[5px] h-[24px] bg-[#FB3873]" /> 
		<PopupHeader text={text} />
	</div>
  )
}

export default LicenseBigTitle