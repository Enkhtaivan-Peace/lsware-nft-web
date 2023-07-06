/**
 * @createdBy Phill Anderson 2023/6/22
 */
import Image from 'next/image'
import React, { useRef, useState } from 'react'
import SelectOptions from './SelectOptions'
import useOnClickOutside from 'common/mouse/useOnClickOutside'

function Select(props) {
    // props : defaultVal, width, options, onSelect
    const { defaultVal, width } = props
    const ref = useRef()
    const [ isOpenOptions, setIsOpenOptions ] = useState(false)
    useOnClickOutside(ref, ()=> {
      setIsOpenOptions(false)
    })
    const style = {
      width: width || '100%'
    }

  return (
    <div ref={ref} className='relative min-w-[168px] rounded-[8px] px-[10px] py-p[5px] cursor-pointer border border-[#656565]'>
        <div className='flex justify-between w-full' onClick={ () => setIsOpenOptions(prev => !prev) }>
            <p className='text-[#ABABAB] text-[18px] font-[400] flex items-center pb-1'>{ defaultVal.text }</p>
                <Image  src={'/chevron-down.svg'} width={26} height={26} alt='select-box-chevron' className={`${isOpenOptions ? 'rotate-180' : 'rotate-0'}`} />
        </div>
        <SelectOptions isOpen = {isOpenOptions} setIsOpenOptions={setIsOpenOptions} {...props} />
    </div>
  )
}

export default Select