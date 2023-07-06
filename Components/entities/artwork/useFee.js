/**
 * @createdBy Phill Anderson 2022/3/2
 */
import useCrud from 'common/axios/crud'
import { useGlobalContext } from 'common/global/useGlobalContext'
import { useState } from 'react'
import { apis } from 'utils/libs'

function useFee() {
    const { setGlobalLoading } = useGlobalContext()
    const { getModel } = useCrud()
    const [ feeObject , setFeeObject ] = useState({
        feeDetail : null,
        feeList: []
    })

    async function getAllFees(currency) {
        try { 
            const res = await getModel(apis.fees + `?currency=${currency}`)
            setFeeObject( (prev) => ({ ...prev, feeList: res?.result }))
            return res?.result
        } catch(e) {
            const msg = calcMessage(e?.response.status)
            return msg
        }
    }

    async function getFee(name, currency) {
        try {
             const res = await getModel(apis.fees + `/${name}?currency=${currency}`)
             setFeeObject((prev) => ({ ...prev, feeDetail: res?.result }))
             return res
        } catch(e) {
            if( e?.response?.status ) {
                const msg = calcMessage(e?.response?.status)
                return msg
            }
            throw new Error(e)
        }
    }

    async function getLicenseIssuance(artworkCurrency) {
        setGlobalLoading(true)
      try {
        const res = await getModel(apis.licenseIssuance + artworkCurrency)
        return res
      } catch(e) {
          console.error(e)
          if(e?.response.status) {
              return calcMessage(e?.response.status)
          }
      } finally {
        setGlobalLoading(false)
      }
    }
  
    return {
        getAllFees, 
        getFee, 
        feeObject,
        getLicenseIssuance
    }
}

export default useFee