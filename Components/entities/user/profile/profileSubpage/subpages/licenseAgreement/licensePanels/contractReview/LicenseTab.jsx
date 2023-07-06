import React from "react";

const LicenseTab = ({ lists, tabIndex, setTabIndex }) => {
  
  return (
    <>
      <div className="w-full flex justify-between gap-6">
        <ul
          id="typeList"
          className="w-full overflow-auto hidden invisible md:flex md:visible gap-2">
          {lists?.map((e, i) => (
            <li key={'lice-' + i}>
                <button
                  key={'leda' + i }
                  onClick={() => setTabIndex(i)}
                  className={`lg:text-lg font-regular border rounded-full ${
                    i === tabIndex
                      ? "border-[#FB3873] text-white"
                      : "border-[#434343] text-[#B0B0B0]"
                  } px-4 py-1 cursor-pointer text-[18px]`}>
                      {e?.value}
                </button>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default LicenseTab;
