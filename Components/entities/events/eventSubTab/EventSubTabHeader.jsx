import useTab from 'Components/ui/tab/useTab';
import React from 'react'
import EventSubTabLink from './EventSubTabLink';

function EventSubTabHeader(props) {
    const { subTabHeader, handleClick } = props
    const { activeTabId } = useTab()
  return (
    <ul id="typeList" className="w-full overflow-auto hidden invisible md:flex md:visible gap-2">
			{
        subTabHeader?.map((header, idx) => (
            <EventSubTabLink key={ 'sub-tab-link-' + idx } handleClick={handleClick} {...header}  />
			  ))
      }
	</ul>
  )
}

export default EventSubTabHeader