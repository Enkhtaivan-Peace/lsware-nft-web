import React, { useEffect, useState } from 'react'
import ArtistCard from './ArtistCard'
import useArtist from './useArtist'
import MainGrid from 'Components/ui/containers/Grid'
import Pagination from 'Components/ui/pagination/Pagination'
import Select from 'Components/ui/select/Select'
import useCommonTranslation from 'locale/useCommonTranslation'
import { useRouter } from 'next/router'
import ArtistBanner from './ArtistBanner'

function ArtistList() {
    const { getArtists, artistList } = useArtist()
    const artists = artistList?.result?.content
    const {
        filterItemI18,
		ascendingOrderI18,
		descendingOrderI18,
        menuTexts
    } = useCommonTranslation();
    const { locale } = useRouter();

    const [ select, setSelect ] = useState({
        text: menuTexts.filterItemI18,
        val: 'default'
    })

    useEffect(()=>{
        setSelect({
            text: menuTexts.filterItemI18,
            val: 'default'
        })
    },[locale])

    const options = [
        {
            text: menuTexts.ascendingOrderI18,
            val: 'asc',
        },
        {
            text: menuTexts.descendingOrderI18,
            val: 'desc',
        }
    ]

    const [pageNum, setPageNum] = useState(0);
    const paginate = (num) => {
      setPageNum(num);
    };

    useEffect(() => {
        if(select.val === 'default'){
            getArtists(`?page=${pageNum}&size=${16}`)
        } else {
            getArtists(`?sort=nick_name,${select.val},&page=${pageNum}&size=${16}`)
        }
        setSelect(select)
    },[pageNum, select])

  return (
    <div>
        <div className='flex justify-end pt-[50px] pb-[25px]'>
            <Select 
                defaultVal = { select } 
                width={105} 
                onSelect={ setSelect }
                options={options}
            />
        </div>
        <div>     
            <MainGrid>
                {
                    artists?.length > 0 && artists.map(( artist, idx) => (
                        <ArtistCard key={'artist-' + idx} {...artist} />
                    ))
                }
            </MainGrid>
        </div>
        <div className='flex justify-center pt-[109px] pb-[209px]'>
            <Pagination
                toLastPage={paginate}
                toFirstPage={paginate}
                toPrevPage={paginate}
                toNextPage={paginate}
                totalPages={artistList?.result?.totalPages}
                data={artists}
                current={artistList?.result?.number}
                changePage={paginate}
              />
        </div>
    </div>
  )
}

export default ArtistList