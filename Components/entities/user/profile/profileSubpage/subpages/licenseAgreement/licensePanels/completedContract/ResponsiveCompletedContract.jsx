/**
 * @createdBy Duka 2022/04
 */
import React, { useEffect } from 'react'
import useMyPageTranslation from 'locale/useMypageTranslation'
import useLicense from 'Components/entities/license/useLicense'
import usePopup from "Components/ui/popup/usePopup";
import useArtworkTranslation from 'locale/useArtworkTranslation';

function ResponsiveCompletedContract() {
  const { allRightsI18 } = useArtworkTranslation();
  const { view_contractI18 } = useMyPageTranslation();
  const { handleShowModal, MODAL_TYPES } = usePopup();
  const {
    getPaidLicenses,
    paidLicenses,
    licensePagination,
    setLicensePagination
  } = useLicense()

  function showLLicenseViewContract() {
    handleShowModal(MODAL_TYPES.LICENSE_VIEWCONTRACT)
  }

  useEffect(() => {
    getPaidLicenses()
  }, [licensePagination])

  useEffect(() => {
    return () => setLicensePagination((prev) => ({ ...prev, page: 1 }))
  }, [])

  return (
    <div className='md:hidden lg:flex px-5 md:px-20 gap-14'>
      <table role='table for holding artworks profile page'
        className='md:hidden'>
        <tbody>
          {
            paidLicenses.result.content.map((license, idx) => {
              const {
                artworkName,
                artworkOwnerName,
                buyerName,
                rights
              } = license
              return (
                <tr key={'completed-contract-' + idx} className='border-b'>
                  <td className='flex flex-col border-none'>
                    <div>{artworkOwnerName}</div>
                    <div className='font-[300] text-[12px] mt-4'>
                      {rights &&
                        rights[0] &&
                        rights[0].code &&
                        allRightsI18[rights[0].code]}
                      {rights && rights.length > 1
                        ? " 외 " + (rights.length - 1)
                        : ""}
                    </div>
                  </td>
                  <td className='border-none'>
                    {buyerName}
                    <div className='flex justify-center items-center mt-2'>
                      <button
                        onClick={showLLicenseViewContract}
                        className="border font-noto text-[14px] font-[300] text-[#333] rounded-sm flex justify-center items-center h-[27px] border-[#333] px-[10px] w-fit my-[5px] mx-auto"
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
    </div>
  )
}

export default ResponsiveCompletedContract