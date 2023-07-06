import React from 'react'
import useAbout from '../useAbout'
import useTab from 'Components/ui/tab/useTab'

function AboutTabPanel() {
  const { abouts } = useAbout()
  const { activeTabId } = useTab()
  const panelData = abouts?.result[activeTabId]

  return (
    <div className='flex flex-col justify-center items-center min-h-[360px] py-4 bg-[#1F1F1F]'>
        {
          panelData?.imageUrl ?  <img src={panelData?.imageUrl} width="100%" height="auto" alt='panel-image' /> : 'no image'
        }
          
    </div>
  )
}

export default AboutTabPanel