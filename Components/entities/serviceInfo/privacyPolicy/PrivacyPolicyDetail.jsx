import { Container } from '@mui/material'
import { useRouter } from 'next/router'
import React, { useEffect, useState } from 'react'
import useServiceInfo from '../useServiceInfo'

function PrivacyPolicyDetail() {
    const { query } = useRouter()
    const { getTermDetail } = useServiceInfo()
    const [ privacyDetail, setPrivacyDetail ] = useState(null)
    useEffect(() => {
        if(query.id) {
            getTermDetail(query.id).then((res) => (
                setPrivacyDetail(res)
            ))
        }
    },[])
  return (
    <Container>
        {
            privacyDetail && 
            <div 
                className='w-full' 
                dangerouslySetInnerHTML={{ __html: privacyDetail.content }} 
            />
        }
    </Container>
  )
}

export default PrivacyPolicyDetail