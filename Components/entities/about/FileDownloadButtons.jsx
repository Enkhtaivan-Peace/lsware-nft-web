import React from 'react'
import RoundButton from "Components/ui/button/RoundButton";
import useAbout from './useAbout';
import useTab from 'Components/ui/tab/useTab';

function FileDownloadButtons() {
    const { abouts } = useAbout()
    const { activeTabId } = useTab()
    const activePanelData = abouts?.result[activeTabId]

  return (
    <div className="w-full flex justify-end pb-5">
        {
            activePanelData?.instructionUrl && activePanelData.instructionName &&
            <RoundButton width={274}>
                <a target='_blank' href={activePanelData.instructionUrl}>
                    { activePanelData.instructionName }
                </a>
            </RoundButton>
        }
        {
            activePanelData?.introductionUrl && activePanelData.introductionName &&
            <RoundButton width={274}>
                <a target='_blank' href={activePanelData.introductionUrl}>
                    { activePanelData.introductionName }
                </a>
            </RoundButton>
       }
    </div>
  )
}

export default FileDownloadButtons