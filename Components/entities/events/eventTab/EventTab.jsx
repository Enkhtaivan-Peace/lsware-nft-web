import React from 'react'
import EventTabHeader from './EventTabHeader'
import EventTabPanels from './EventTabPanels'
import { TabProvider } from 'Components/ui/tab/useTabContext'

function EventTab() {
  return (
    <TabProvider>
        <EventTabHeader />
        <EventTabPanels />
    </TabProvider>
  )
}

export default EventTab