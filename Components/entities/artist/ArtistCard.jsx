import MainCard from 'Components/ui/card/MainCard'
import MainImage from 'Components/ui/image/MainImage'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import defPro from "public/def_pro.png";

function ArtistCard(props) {
  const { 
      id, 
      nickName, 
      bgFileUrl,
      profileImgUrl, 
  } = props
  
  return (
    <MainCard>
        <Link href={ '/artist/' + id }>
          <a>
              <MainCard.Header height={200}>
                  <MainImage src={ bgFileUrl || '/artist-gray.png' } />                  
              </MainCard.Header>
              <MainCard.Body>
                      <div className='absolute -top-[40%] left-[50%] -translate-x-[50%] w-[80px] h-[80px] overflow-hidden rounded-full'>
                          <Image  src={profileImgUrl || defPro} width={80} height={80} objectFit='cover' alt='circle' className='bg-black'/>
                      </div>
                      <h1 className='pt-[49px] pb-[30px] text-[18px] text-center'>{ nickName }</h1>
              </MainCard.Body>
          </a>  
        </Link>   
    </MainCard>
  )
}

export default ArtistCard