import { useTabContext } from './useTabContext'

function useTab() {
    const { activeTabId, setActiveTabId } = useTabContext()
        
    return { 
        activeTabId,
        setActiveTabId 
    }
}

export default useTab