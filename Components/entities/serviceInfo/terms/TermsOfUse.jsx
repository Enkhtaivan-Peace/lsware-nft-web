import React from 'react'
import { useEffect } from "react";
import Title from "Components/ui/typography/Title";
import NetWorkError from "Components/ui/error/NetworkError";
import useServiceInfo from "Components/entities/serviceInfo/useServiceInfo"
import { useRouter } from "next/router";
import useCommonTranslation from "locale/useCommonTranslation";
import TermsListByType from './TermsListByType';
function TermsOfUse() {
    const { termsOfService: termsOfServiceI18 } = useCommonTranslation();
    const { getTerms, termsOfUse } = useServiceInfo()
    const { locale } = useRouter()
    
    useEffect(() => {
      getTerms()
    }, [locale]);
  return (
    <div className="w-full py-8">
        <div className="container mx-auto">
          <div className="flex justify-center font-noto text-center">
            <Title title={termsOfServiceI18} />
          </div>
          <div className={`w-full rounded-xl`}>
            {termsOfUse ? 
              <>
                <div className="w-full " dangerouslySetInnerHTML={{ __html: termsOfUse.content }} />
                <TermsListByType />
              </>
                : 
                <div className="w-full h-96">
                  <NetWorkError />
                </div>
            }
          </div>
        </div>
      </div>
  )
}

export default TermsOfUse