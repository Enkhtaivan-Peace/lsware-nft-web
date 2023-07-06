import React, { useEffect, useState } from 'react'
import useLicense from 'Components/entities/license/useLicense'
import useMyPageTranslation from 'locale/useMypageTranslation'
import ItsEmpty from 'Components/ui/error/ItsEmpty'
import ResponsiveContractReview from './ResponsiveContractReview';
import Pagination from 'Components/ui/pagination/Pagination'
import ContractReviewItem from './ContractReviewItem'
import { useGlobalContext } from 'common/global/useGlobalContext';
import NoWorkYet from 'Components/ui/error/NoWorkYet';
import NodataMessage from 'Components/ui/error/NodataMessage';
import useCommonTranslation from 'locale/useCommonTranslation';

function ContractReview() {
  const { noLicenseI18 } = useCommonTranslation()
  const {
    worknameI18,
    copyrightHolderI18,
    applicantI18,
    subject_rightI18,
    situationI18
  } = useMyPageTranslation()

  const {
    getLicenseRequests,
    licenseRequests,
    licensePagination,
    setLicensePagination
  } = useLicense()


  const [pageNum, setPageNum] = useState(0);
  const paginate = (num) => {
    setPageNum(num);
  };

  useEffect(() => {
    getLicenseRequests(pageNum)

  }, [pageNum])

  useEffect(() => {
    return () => {
      setLicensePagination((prev) => ({ ...prev, page: 1 }))
    }
  }, [])

  return (
    <div>
      {
        licenseRequests?.result?.content?.length > 0 ?
          <>
            <table role='table for holding artworks profile page' className='hidden md:block'>
              <colgroup>
                <col width="12%" />
                <col width="8%" />
                <col width="8%" />
                <col width="10%" />
                <col width="12%" />
              </colgroup>
              <thead>
                <tr>
                  <td>{worknameI18}</td>
                  <td>{copyrightHolderI18}</td>
                  <td>{applicantI18}</td>
                  <td>{subject_rightI18}</td>
                  <td>{situationI18}</td>
                </tr>
              </thead>
              <tbody>
                {
                   licenseRequests?.result?.content.map((license, idx) => {
                    return (
                      <ContractReviewItem key={'review-' + idx} {...license} />
                    )
                  })
                }
              </tbody>
            </table>
            <ResponsiveContractReview />
            <div className='flex w-full justify-center pt-[100px]'>
              <Pagination
                data={licenseRequests?.result?.content}
                current={licenseRequests?.result?.number}
                toLastPage={paginate}
                toFirstPage={paginate}
                toPrevPage={paginate}
                toNextPage={paginate}
                changePage={paginate}
                totalPages={licenseRequests?.result?.totalPages}
              />
            </div>
          </> : <NodataMessage text={noLicenseI18} />
      }
    </div>
  )
}

export default ContractReview