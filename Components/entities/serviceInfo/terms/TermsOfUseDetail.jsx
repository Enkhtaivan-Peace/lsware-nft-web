import { useRouter } from 'next/router'
import React, { useEffect } from 'react'
import useServiceInfo from '../useServiceInfo'
import { useState } from 'react'
import Container from 'Components/ui/containers/Container'

function TermsOfUseDetail() {
    const { locale, query } = useRouter()
    const { getTermDetail } = useServiceInfo()
    const [ termDetail, setTermDetail ] = useState(null)
    useEffect(() => {
        if(query.id){
            getTermDetail(query.id).then((res)=> {
                setTermDetail(res)
            })
        }
    },[locale])
  return (
    <Container>
        {
            termDetail && <div className='w-full' dangerouslySetInnerHTML={{ __html: termDetail.content }} />
        }
    </Container>
  )
}

export default TermsOfUseDetail