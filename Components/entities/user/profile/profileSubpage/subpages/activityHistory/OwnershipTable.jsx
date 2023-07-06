import useArtwork from 'Components/entities/artwork/useArtwork'
import ItsEmpty from 'Components/ui/error/ItsEmpty'
import PerTransaction from './PerTransaction'
import useOwnership from './useOwnership'
import useMyPageTranslation from 'locale/useMypageTranslation'
import Pagination from 'Components/ui/pagination/Pagination'
import { useState, useEffect } from 'react'
import NoWorkYet from 'Components/ui/error/NoWorkYet'
import OwnershipResponsiveTable from './OwnershipResponsiveTable'
import NodataMessage from 'Components/ui/error/NodataMessage'
import useCommonTranslation from 'locale/useCommonTranslation'

function OwnershipTable() {
  const { noActivityHistoryI18 } = useCommonTranslation()
  const { 
    activityI18,     
    workI18,
    priceI18 
  } = useMyPageTranslation()
  const { 
    ownedArtworks, 
    getOwnedArtworks 
  } = useArtwork()
  const [pageNum, setPageNum] = useState(0);

  const paginate = (num) => {
    setPageNum(num);
  };

  useEffect(() => {
    getOwnedArtworks(pageNum);
  }, [pageNum]);
  console.log('ownedArtworks?.result?.content', ownedArtworks?.result?.content)
  return (
    <>
      {
        ownedArtworks?.result?.content?.length > 0 ? 
        <>
          <div className='hidden md:flex md:flex-col pt-6 h-full'>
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
                <OwnershipResponsiveTable />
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
              </> 
          </div>
        </>
        : 
        <div className='md:-mt-14 '>
            <NodataMessage text={noActivityHistoryI18} />
        </div>
      }
    </>  
  )
}

export default OwnershipTable