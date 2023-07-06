import { LicenseProvider } from 'Components/entities/license/useLicenseContext'
import Tab from 'Components/ui/tab/Tab'
import React, { useState } from "react";
import { motion } from "framer-motion";
import AnimateHeight from "react-animate-height";
import LicenseTabheader from './LicenseTabheader'
import LicenseTabPanels from './LicenseTabPanels'
import useArtworkTranslation from 'locale/useArtworkTranslation'
import SubpageResponsiveMenu from "Components/entities/user/profile/profileSubpage/SubpageResponsiveMenu";
import { BsChevronDown } from 'react-icons/bs';

function LicenseAgreement() {
  const { copyrightLicenseI18 } = useArtworkTranslation()
  const [opened, setOpened] = useState(false);

  function isOpen() {
    setOpened(!opened);
  }

  return (
    <LicenseProvider>
      <div className="w-100 pb-10 flex items-center justify-between px-5">
        <h1
          style={{
            fontSize: 26,
            fontFamily: '"Noto Sans KR", sans-serif',
            fontWeight: 500
          }}
        >
          {copyrightLicenseI18}
        </h1>
        <div onClick={isOpen} className="text-2xl cursor-pointer lg:hidden">
          <motion.div animate={{ rotate: opened ? [0, 180] : [180, 0] }} transition={{ duration: .4 }}>
            <BsChevronDown />
          </motion.div>
        </div>
      </div>
      <AnimateHeight duration={400} height={opened ? 'auto' : 0} className="w-full transition duration-400 overflow-hidden px-5">
        <SubpageResponsiveMenu isMobile={true} />
      </AnimateHeight>
      <Tab>
        <div role='license agreement tab' aria-label='tab'>
          <LicenseTabheader />
          <LicenseTabPanels />
        </div>
      </Tab>
    </LicenseProvider>
  )
}

export default LicenseAgreement