/**
 * @createdBy Duka 2022/04
 */
import React, { useEffect } from 'react'
import useLicense from 'Components/entities/license/useLicense'
import DisplayStatusButton from './DisplayStatusButton'
import useArtworkTranslation from 'locale/useArtworkTranslation'

function ResponsiveContractReview() {
  const { allRightsI18 } = useArtworkTranslation();
  const {
    getLicenseRequests,
    licenseRequests,
    licensePagination,
    setLicensePagination
  } = useLicense()

  useEffect(() => {
    getLicenseRequests()
  }, [licensePagination])

  useEffect(() => {
    return () => {
      setLicensePagination((prev) => ({ ...prev, page: 1 }))
    }
  }, []) 
  
  return (
    <div className='md:hidden border-t-0 lg:flex px-5 md:px-20 gap-14'>
      <table role='table for holding artworks profile page'
        className='md:hidden'>
        <tbody>
          {
            licenseRequests?.result?.content.map((license, idx) => {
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
                <tr key={'holding-work-' + idx} className='border-b'>
                  <td className='border-none'>
                    <div className='mb-3'>{artworkOwnerName}</div>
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
                    <div className='mb-3'>{buyerName}</div>
                    <DisplayStatusButton {...license} />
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

export default ResponsiveContractReview