import React from 'react'
import { useSubpageContext } from './useSubpageContext'

function useSubpage() {
    const { 
       activeSubpageIdx, 
       setActiveSubpageIdx, 
       headerItem,
       chosenSubMenuText, 
       setChosenSubMenuText 
    } = useSubpageContext()

    async function changeSubpage(value = 0) {
      setActiveSubpageIdx(value)
    }
    
  return {
      activeSubpageIdx,
      changeSubpage,
      headerItem,
      chosenSubMenuText, 
      setChosenSubMenuText 
   }
}

export default useSubpage