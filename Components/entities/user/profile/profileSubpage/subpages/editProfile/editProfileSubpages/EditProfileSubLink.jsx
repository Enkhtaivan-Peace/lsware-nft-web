import React from 'react'

function EditProfileSubLink(props) {
    const { 
        id, 
        text, 
        activeSubpage, 
        setActiveSubpage
    } = props
    const isActive = activeSubpage === id
    
  return (
    <li className={`${ isActive ? 'text-[#E6E6E6]' : 'text-[#898989]' } py-2 first:pt-0 text-[18px] cursor-pointer`} onClick={() => setActiveSubpage(id)}>
        { text }
    </li>
  )
}

export default EditProfileSubLink