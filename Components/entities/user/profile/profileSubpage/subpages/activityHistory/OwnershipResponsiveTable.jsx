import useArtwork from 'Components/entities/artwork/useArtwork'
import React from 'react'
import MobilePerTransaction from './MobilePerTransaction'
import PaginationNice from 'Components/ui/pagination/PaginationNice'

function OwnershipResponsiveTable() {
  const {  ownedArtworks, artPagination, changeArtPagination } = useArtwork()

  async function handlePagination(e, value) {
    await changeArtPagination(value)
  }
  
  return (
    <div className='mt-6 md:hidden'>
        <table>
          <tbody>
            {
                ownedArtworks?.result?.content?.length > 0 && ownedArtworks?.result?.content?.map((artwork, idx) => (
                  // энэ хэсэгт null - ийн алдаа гарч байгааг засах
                  // <MobilePerTransaction key={'art-progress-' + idx } { ...artwork } />
                  <></>
                ))
            }
          </tbody>
        </table>
        <div className='flex w-full justify-center pt-[100px]'>
            <PaginationNice 
              data={{ data: ownedArtworks?.result, page: artPagination?.page }}
              onChange= { handlePagination }  
            />
        </div>
    </div>
  )
}

export default OwnershipResponsiveTable