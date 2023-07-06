import React, { useEffect, useState } from 'react'
import useMyPageTranslation from 'locale/useMypageTranslation'
import useLicense from 'Components/entities/license/useLicense'
import PaginationNice from 'Components/ui/pagination/PaginationNice'
import ItsEmpty from 'Components/ui/error/ItsEmpty'
import ResponsiveCompletedContract from './ResponsiveCompletedContract'
import usePopup from "Components/ui/popup/usePopup";
import useArtworkTranslation from 'locale/useArtworkTranslation'
import ContractView from '../contractReview/ContractView'
import { StampTamTam } from 'Components/ui/_moleculs/Stamps'
import Pagination from 'Components/ui/pagination/Pagination'
function CompletedContract() {
  const { handleShowModal, MODAL_TYPES } = usePopup();
  const { allRightsI18 } = useArtworkTranslation();
  const {
    worknameI18,
    copyrightHolderI18,
    applicantI18,
    subject_rightI18,
    situationI18,
    view_contractI18
  } = useMyPageTranslation()

  const {
    getPaidLicenses,
    paidLicenses,
    licensePagination,
    setLicensePagination
  } = useLicense()

  const [pageNum, setPageNum] = useState(0);
  const paginate = (num) => {
    setPageNum(num);
  };

  function showLicenseViewContractPopup(license) {
    handleShowModal(MODAL_TYPES.LICENSE_VIEWCONTRACT, { license: license })
  }

  useEffect(() => {
    getPaidLicenses(pageNum)
  }, [pageNum])

  useEffect(() => {
    return () => setLicensePagination((prev) => ({ ...prev, page: 1 }))
  }, [])

  return (
    <div>
      {
        paidLicenses?.result?.content?.length > 0 ?
          <>
            <table role='table for holding artworks profile page'
              className='hidden md:block'>
              <colgroup>
                <col width="10%" />
                <col width="7%" />
                <col width="7%" />
                <col width="9%" />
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
                  paidLicenses.result.content.map((license, idx) => {
                    const {
                      artworkName,
                      artworkOwnerName,
                      buyerName,
                      rights,
                      artworkFileType,
                      artworkImageUrl,
                      artwork3xThumbnail,
                      tamtamApproved,
                      artworkId
                    } = license
                    return (
                      <tr className='h-[57px] font-[300] text-[#DDDDDD]' key={'completed-contract-' + idx}>
                        <td>
                          <div className='flex flex-row gap-4  px-12'>
                            <div>
                              <ContractView
                                data={{
                                  artworkId,
                                  artworkFileType,
                                  artworkImageUrl,
                                  artwork3xThumbnail,
                                }} />
                            </div>
                            <div className='flex flex-col text-left justify-center'>
                              <div className='text-[#B0B0B0] mb-1 text-[18px] font-bold'>{artworkName}</div>
                              <div className='text-[#B0B0B0]'>{artworkOwnerName}</div>
                              {tamtamApproved && <StampTamTam src={'/star.png'} height={32} width={32} />}
                            </div>
                          </div>
                        </td>
                        <td className='text-[#D5D5D5] underline'>
                          {artworkOwnerName}
                        </td>
                        <td className='text-[#D5D5D5] underline'>
                          {buyerName}
                        </td>
                        <td>
                          {rights &&
                            rights[0] &&
                            rights[0].code &&
                            allRightsI18[rights[0].code]}
                          {rights && rights.length > 1
                            ? " 외 " + (rights.length - 1)
                            : ""}
                        </td>
                        <td>
                          <div className='flex justify-center items-center'>
                            <button
                              onClick={() => showLicenseViewContractPopup(license)}
                              className="border font-noto text-[18px] font-[400] rounded-[5px] border-[#FB3873] bg-[#FB3873] py-1 px-[24px]"
                            >
                              {view_contractI18}
                            </button>
                          </div>
                        </td>
                      </tr>
                    )
                  })
                }
              </tbody>
            </table>
            <ResponsiveCompletedContract />
            <div className='flex w-full justify-center pt-[100px]'>
                <Pagination
                  data={paidLicenses?.result?.content}
                  current={paidLicenses?.result?.number}
                  toLastPage={paginate}
                  toFirstPage={paginate}
                  toPrevPage={paginate}
                  toNextPage={paginate}
                  totalPages={paidLicenses?.result?.totalPages}
                  changePage={paginate}
                />
            </div>
          </> : <ItsEmpty />
      }
    </div>
  )
}

export default CompletedContract