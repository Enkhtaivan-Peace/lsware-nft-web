/**
 * @createdBy Phill Anderson 2022/02/27
 */
import useAlertTranslation from 'locale/useAlertTranslation';
import useCommonTranslation from 'locale/useCommonTranslation';
function useMessageFactory() {
    const { loginCredentialErrorI18 }  = useCommonTranslation()
    const { walletBalanceLowI18 } = useAlertTranslation()
    const calcMessage = (statusCode) => {
        switch(statusCode) {
            case 400:  return { code: statusCode, msg: 'буруу өгөгдөл'}; 
            case 401: return { code: statusCode, msg: 'нэвтрээгүй байна'}; 
            case 404: return { code: statusCode, msg: 'Ийм өгөгдөл байхгүй!' };
            case 405: return { code: statusCode, msg:loginCredentialErrorI18 }; 
            case 500: return { code: statusCode, msg: 'сэрвэр талын алдаа'};
            default: return { code: statusCode, msg:'ali ni ch bish' }
        }
    }

    const calcMetamaskMessage = (error) => {
        if(error.data) {
            console.error( 'metamask алдаа: ', error.data )
            if(error.data.message.includes("insufficient funds")) {
                return walletBalanceLowI18
            }
            return 'failed'
        }
        if(error.message === "MetaMask Tx Signature: User denied transaction signature.") {
            return 'cancelled'
        }
        return 'failed'
    }
  return { calcMessage, calcMetamaskMessage }
}
export default useMessageFactory
