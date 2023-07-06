import React, { useEffect } from 'react'
import { FaFacebook } from "react-icons/fa";
import { AiFillInstagram, AiOutlineTwitter } from "react-icons/ai";
import star from "public/star.png";
import pro from "public/def_pro.png";
import Image from 'next/image';
import useProfile from '../user/profile/useProfile';
import Link from 'next/link';

function ArtistProfile(props) {
  const {
    name,
    avatar,
    description,
    tatamApproved,
    id,
  } = props
  const { profileUser, getUserProfile } = useProfile()

  useEffect(() => {
    getUserProfile()
  }, [])

  return (
    <div className="w-full relative" >
      <div
        className="w-[80px] h-[80px] absolute rounded-full bg-white"
        style={{
          top: "-4rem",
          left: "calc(50% - 2.5rem)"
        }}>
        <div
          className={`w-full h-full relative rounded-full bg-white overflow-hidden`}>
          <div
            className={`w-full h-full rounded-full overflow-hidden relative bg-[#333] border-[#999] border ${avatar ? "" : "flex items-end justify-center"
              }`}>
            <Image
              unoptimized
              priority
              src={avatar ? avatar : pro}
              alt=""
              objectFit={avatar ? "cover" : ""}
              layout={avatar ? "fill" : ""}
            />
          </div>
        </div>
      </div>
      <div className="w-full relative flex justify-center pt-[20px] items-center">
        <div className="flex items-center gap-2 justify-center">
          <h1
            style={{
              fontFamily: '"Open Sans", sans-serif',
              fontSize: 18,
              fontWeight: 500,
              color: '#DDDDDD'
            }}>
            {name}
          </h1>
          {tatamApproved && (
            <div className="w-8 my-2 relative">
              <Image src={star} alt="" />
            </div>
          )}
        </div>
      </div>
      <div
        className="w-100 mt-[11px] mb-[20px] mx-5"
        style={{
          color: "#666666",
          fontFamily: '"Noto Sans KR", sans-serif',
          fontWeight: 300,
          fontSize: 15
        }}>
        <div className="container mx-auto lg:px-20 px-4">
          <p className="text-[16px] text-[#7B7B7B] font-400 text-center lg:px-40 px-2">{description}</p>
        </div>
      </div>
      <div className='flex flex-row gap-2 justify-center items-center '>
        {profileUser?.instagram &&
          <Link passHref href={profileUser?.instagramUrl}>
            <div className='border border-[#999999]  rounded-full p-[3px] cursor-pointer'>
              <span className='flex justify-center items-center'>
                <AiFillInstagram className='text-[#999999] w-[20px] h-[20px]' />
              </span>
            </div>
          </Link>
        }
        {profileUser?.twitter == true &&
          <Link passHref href={profileUser?.twitterUrl}>
            <div className='border border-[#999999]  rounded-full p-[3px] cursor-pointer'>
              <span className='flex justify-center items-center'>
                <AiOutlineTwitter className='text-[#999999] w-[20px] h-[20px]' />
              </span>
            </div>
          </Link>
        }
        {profileUser?.facebook == true &&
          <Link passHref href={profileUser?.facebookUrl}>
            <div className='border border-[#999999]  rounded-full p-[3px] cursor-pointer'>
              <span className='flex justify-center items-center'>
                <FaFacebook className='text-[#999999] w-[20px] h-[20px]' />
              </span>
            </div>
          </Link>
        }
      </div>
    </div>
  )
}

export default ArtistProfile