import React from 'react'
import EditProfile from '../profileSubpage/subpages/editProfile/EditProfile'
import Settings from '../profileSubpage/subpages/settings/Settings'

const specialPages = [
    <EditProfile key={'dwad2'} />,
    <Settings key={'dai3j4'} />
]

function SpecialPage({ activePageId }) {

  return (
    <div className='w-full flex pt-[100px] text-[#D4D4D4]'>
        { specialPages[activePageId] }
    </div>
  )
}

export default SpecialPage