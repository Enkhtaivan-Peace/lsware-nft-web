import useCrud from 'common/axios/crud'
import { useGlobalContext } from 'common/global/useGlobalContext'
import useMessageFactory from 'common/message/useMessageFactory'
import useMetamask from 'common/metamask/useMetamask'
import useMetaNetwork from 'common/metamask/useMetaNetwork'
import useAlertTranslation from 'locale/useAlertTranslation'
import { apis } from 'utils/libs'
import { useWalletContext } from './useWalletContext'

function useRegisteredWallet() {
    const { walletAddressRegisteredI18 } = useAlertTranslation()
    const { setGlobalLoading } = useGlobalContext()
    const { calcMessage } = useMessageFactory()
    const {  getModel, deleteModel, postModel }  = useCrud()
    const { 
        getCurrentMetaAddress 
    } = useMetamask()
    const { getNetworkName } = useMetaNetwork()

    const { 
        activeWallets, 
        setActiveWallets,
        activeIndex, 
        setActiveIndex,
        copied, 
        setCopied,
        walletLoading, 
        setWalletLoading,
    } = useWalletContext()
   
    async function addWallet() {
            setGlobalLoading(true)
        try {
            const address = await getCurrentMetaAddress()
            const { network, currency } = await getNetworkName()
            const data = { address, currency,network  }
            const res = await postModel(apis.wallet, data, true)
            if(res?.error?.response?.data?.message === 'failed.user.wallet.exist'){
                alert(walletAddressRegisteredI18)
                return
            }    
            return res
        } catch(e) {
            throw new Error(e)
        } finally {
            setGlobalLoading(false)
        }
    }

    async function handleAddWallet() {
        setWalletLoading( (prev) => ({ ...prev, addBtnLoading: true }))
      try {
        const { success } =  await addWallet()
        // enenii daraa component - ийг ямар нэгэн байдлаар re-render хийх ёстой
      } catch(e) {
        console.error(e)
      } finally {
        setWalletLoading( (prev) => ({ ...prev, addBtnLoading: false }))
      }
    } 
  
    async function getActiveWallets(disableContext = false) {
           setGlobalLoading(true)
        try {
            const res = await getModel(apis.wallet, true)
            if(!disableContext) {
                setActiveWallets(res?.result)
            }
            return res?.result
        } catch(e) {
                if(e?.response?.status) {
                    return calcMessage(e?.response.status)
                }
                throw new Error(e)
        } finally {
            setGlobalLoading(false)
        }
    }
   
    async function deleteWallet(address, idx) {
            setActiveIndex(idx)
            setWalletLoading( (prev) => ({ ...prev, deleteBtnLoading: true }))
        try {
            const res = await deleteModel(apis.wallet + `/${address}`, true)
            return res
        } catch(e) {
            console.error(e?.response)
            if(e?.response.status === 409) {
                alert('현재 지갑주소로 발행된 작품이 있는 경우에는 지갑을주소를 삭제할 수 없습니다.')
                return
            }
        } finally {
            setTimeout(() => {
                setWalletLoading( (prev) => ({ ...prev, deleteBtnLoading: false }))
            },[1000])
        }
    }

    async function copyClipboard(text) {
            try {
                navigator.clipboard.writeText(text);
                return true
            } catch(e) {
                throw new Error(e)
            }
    }

    //@createdBy Narada0927
    const copyWalletHandler = (index, text) => {
            setCopied(true);
            setActiveIndex(index);
            if (navigator.clipboard && window.isSecureContext) { 
                copyClipboard(text).then( (isCopied) => {
                    if(!isCopied) return
                    
                    setTimeout(() => {
                        setCopied(false)
                    }, [1500])
                
                })
            }
            // text area method
            let textArea = document.createElement("textarea");
            textArea.value = text;
            // make the textarea out of viewport
            textArea.style.position = "fixed";
            textArea.style.left = "-999999px";
            textArea.style.top = "-999999px";
            document.body.appendChild(textArea);
            textArea.focus();
            textArea.select();
            return new Promise((res, rej) => {
                document.execCommand("copy") ? res() : rej();
                textArea.remove();
            });
    }

  return {
    activeWallets,
    getActiveWallets,
    deleteWallet,
    copyWalletHandler,
    copied,
    activeIndex,
    setActiveIndex,
    addWallet,
    handleAddWallet,
    walletLoading
  }
}

export default useRegisteredWallet