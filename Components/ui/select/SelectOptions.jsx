import React from 'react'

function SelectOptions(props) {
    const { isOpen, options, setIsOpenOptions, onSelect } = props

    const style = {
        position: 'absolute',
        top: '103%',
        left: '0',
        width: '100%',
        height: `${isOpen ? 'auto': '0'}`,
        background: 'transparent',
        display: `${isOpen ? 'block': 'none' }`,
        zIndex: `${isOpen ? '9999': '0' }`
    }

    function onClick(value) {
        setIsOpenOptions( prev => !prev )
        onSelect(value)
    }

  return (
    <div style={style}>
        <ul>
            {
                options?.map((option ,idx) => (
                    <li 
                        key={'option-' + idx} 
                        className='flex bg-[#181A1A] py-3 pl-5 border-b border-[#ABABAB] rounded-[10px] last:border-0 hover:text-white'
                        onClick={() => isOpen && onClick(option) }
                    >
                        { option.text }
                    </li>
                ))
            }
        </ul>
    </div>
  )
}

export default SelectOptions