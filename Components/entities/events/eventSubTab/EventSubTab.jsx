import React, { useState } from "react";
import EventSubTabHeader from "./EventSubTabHeader";
import { TabProvider } from "Components/ui/tab/useTabContext";

const EventSubTab = ({ subTabHeader, handleClick }) => {
	return (
		<TabProvider>
			<div className="container lg:mx-20 mx-0 mt-4">
				<div className="w-full flex justify-between gap-6">
					<EventSubTabHeader subTabHeader={subTabHeader} handleClick={handleClick} />
				</div>
				
			</div>
		</TabProvider>
	);
};

export default EventSubTab;
