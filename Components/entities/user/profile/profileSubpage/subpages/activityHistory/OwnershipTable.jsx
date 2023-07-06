import useArtwork from 'Components/entities/artwork/useArtwork'
import ItsEmpty from 'Components/ui/error/ItsEmpty'
import PerTransaction from './PerTransaction'
import useOwnership from './useOwnership'
import useMyPageTranslation from 'locale/useMypageTranslation'
import Pagination from 'Components/ui/pagination/Pagination'
import { useState, useEffect } from 'react'
import NoWorkYet from 'Components/ui/error/NoWorkYet'
function OwnershipTable() {
  const { 
    ownedArtworks, 
    getOwnedArtworks 
  } = useArtwork()
  const { 
    activityI18,     
    workI18,
    priceI18 
  } = useMyPageTranslation()
  // const { extraQuery } = useOwnership()
 
  const [pageNum, setPageNum] = useState(0);

  const paginate = (num) => {
    setPageNum(num);
  };

  useEffect(() => {
    getOwnedArtworks(pageNum);
  }, [pageNum]);

  return (
    <div className='hidden md:flex md:flex-col pt-6 h-full'>
      {
        ownedArtworks?.result?.content?.length > 0 ? 
        <>
          <table>
            <colgroup>
                  <col width='9%' />
                  <col width='16%' />
                  <col width='7%' />
                  <col width='8%' />
                  <col width='8%' />
                  <col width='12%' />
            </colgroup>
            <thead>
                  <tr>
                    <td>{activityI18}</td>
                    <td>{workI18}</td>
                    <td>{priceI18}</td>
                    <td>From</td>
                    <td>To</td>
                    <td>Date</td>
                  </tr>
            </thead>
            <tbody>
              {
                  ownedArtworks?.result.content.map((artwork, idx) => (
                      <PerTransaction key={'art-progress-' + idx } { ...artwork } />
                  ))
              }
            </tbody>
          </table>
          <div className='flex w-full justify-center pt-[100px]'>
              <Pagination
                toLastPage={paginate}
                toFirstPage={paginate}
                toPrevPage={paginate}
                toNextPage={paginate}
                totalPages={ownedArtworks?.result?.totalPages}
                data={ownedArtworks?.result?.content}
                current={ownedArtworks?.result?.number}
                changePage={paginate}
              />
          </div>
        </> : 
          <div className=''>
            <NoWorkYet />
          </div>
      }
    </div>
  )
}

export default OwnershipTable