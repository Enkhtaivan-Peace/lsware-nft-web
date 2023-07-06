import React, {useEffect, useState} from 'react'
import MainPopup from 'Components/ui/popup/MainPopup'
import usePopup from 'Components/ui/popup/usePopup'
import useMyPageTranslation from 'locale/useMypageTranslation'

function LicenseRejectPopup() {
    const { hideModal, getCurrentModalprops } = usePopup()
    const { denyReasonsI18, closeI18 } = useMyPageTranslation();
    const [thisProps, setThisProps] = useState(null)
   
    useEffect(() => {
        getCurrentModalprops().then(res => setThisProps(res))
    }, [])

    return (
        <MainPopup width={464}>
             <div className="w-full  mb-[15px]">
          <h1 className="font-noto  tracking-[-1px] text-[16px] text-center mx-[50x] mt-[30px] px-[20px]">
            {denyReasonsI18}
          </h1>
        </div>
        <div className="relative font-noto  tracking-[-1px] text-[16px] text-center mx-[50x] my-[30px] px-[20px]">
          <p>{thisProps?.license?.denyReason}</p>
        </div>
        <div className="flex items-center justify-end">
          <button
          
            onClick={hideModal}
            className="w-full bg-[#333] text-white py-4 cursor-pointer text-center"
          >
            <h1>{closeI18}</h1>
          </button>
        </div>
        </MainPopup>
    )
}

export default LicenseRejectPopup;