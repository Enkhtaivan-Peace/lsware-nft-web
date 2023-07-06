import React, { useRef } from 'react'
import AdTopHeader from './AdTopHeader'
import AdMenu from '../adMenu/AdMenu'
import useElementPosition from 'common/window/useElementPosition'
function AdHeader() {
    const adHeaderRef = useRef(null)
    useElementPosition(adHeaderRef, {globalName:'header'})
  return (
    <header ref={adHeaderRef} className='fixed w-full bg-[#181A1A] bg-opacity-[80%] z-[100] backdrop-blur-[15px] '>
        <AdTopHeader />
        <AdMenu />
    </header>
  )
}

export default AdHeader