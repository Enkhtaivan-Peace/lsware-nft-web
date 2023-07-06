/**
 * @createdBy Phill Anderson 2023/3/20
 */
import React from 'react'
import Image from 'next/image'
import useProfile from '../useProfile'
import usePopup from "Components/ui/popup/usePopup";

function ProfileAvatar() {
  const { profileUser, getUserProfile } = useProfile()
  const { handleShowModal, MODAL_TYPES } = usePopup();

 {/*} function handleProfileImg() {
    getUserProfile().then((res) => {
      handleShowModal(MODAL_TYPES.PROFILE, res);
    })
}*/}
 
  return (
    <div className='absolute left-1/2'>
      <div className="lg:w-[80px] lg:h-[80px] w-[60px] h-[60px] absolute rounded-full" style={{top: "-4rem", left: "calc(50% - 2.5rem)",}}>
          <div className={`w-full h-full relative rounded-full ${profileUser?.profileImgUrl && "bg-[#fff]"} overflow-hidden`}>
              <div className={`w-full h-full rounded-full overflow-hidden relative ${profileUser?.profileImgUrl ? "" : "flex items-end justify-center"} bg-[#333]`}>
                <Image
                  unoptimized
                  priority
                  src={profileUser?.profileImgUrl || '/def_pro.png'}
                  layout={ "fill" }
                  objectFit={"cover"}
                  height={74}
                  width={74}
                  alt=""
                />
              </div>
          </div>
          <div className='flex justify-center'>
              <h1 className="text-center font-500 text-[18px] text-[#DDDDDD]">{profileUser?.nickName}</h1>
          </div>
      </div>
    </div>
  )
}

export default ProfileAvatar