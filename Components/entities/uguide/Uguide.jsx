import React from 'react'
import { TabProvider } from 'Components/ui/tab/useTabContext'
import UguideTab from './uguideTab/UguideTab'
import useFAQpageTranslation from 'locale/useFAQpageTranslation'
import Title from 'Components/ui/typography/Title'
function Uguide() {
    const { contactUsI18 } = useFAQpageTranslation()
  return (
    <div className="flex-1 pt-[50px] lg:pb-[80px] pb-2 w-full font-noto flex flex-col items-center justify-center lg:px-[250px] px-0">
        <Title title = {contactUsI18} />
        <UguideTab />
    </div>
  )
}

export default Uguide