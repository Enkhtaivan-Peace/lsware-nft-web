import React, { useState,  useEffect } from "react";
import useSubpage from "../useSubpage";
import ProfileTabLink from "./ProfileTabLink";
import ProfileResponsiveTabheader from "./ProfileResponsiveTabheader";
import { useRouter } from 'next/router'
import useAuthUser from "Components/entities/user/auth/useAuthUser";

const ProfileHeader = () => {
  const { query } = useRouter()
  const { authUser } = useAuthUser()

  const {  headerItem, changeSubpage } = useSubpage()
    useEffect(() => {
      // өмнөх хуудаснаас mypage рүү шилжихдээ ямар subpage нээх эсэхийг зөвхөн энд бичиж өгнө үү!
        switch(query.subpage) {
            case 'issuedNft': changeSubpage(0); break;
            case 'licenseAgreement': changeSubpage(1); break;
            case 'purchasedNft': changeSubpage(2); break;
            case 'desiredNft': changeSubpage(3); break;
            case 'activityHistory': changeSubpage(4); break;
            default : changeSubpage(0); break;
        }
    },[query])

  return (
      <div className="w-full flex justify-between items-center gap-6 ">
        <div className="hidden md:flex overflow-hidden w-full ">
          <ul
            id="typeList"
            className="w-full overflow-auto hidden invisible md:flex md:visible justify-center">
            {headerItem?.slice(authUser?.role !== "TAMTAM" ? 1 : 0,headerItem?.length)?.map((item, idx) => (
              <ProfileTabLink key={'profile-subpage-header-' + idx } {...item} id={idx} />
            ))}
          </ul>
        </div>
        <ProfileResponsiveTabheader />
      </div>
  );
};

export default ProfileHeader;
