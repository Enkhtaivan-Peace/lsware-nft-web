/**
 * @createdBy duka 2023/4
 */
export default function EditRow({ title, children }) {
  return (
    <div className="flex border-b border-[#232323]">
      <div className="flex items-center py-[22px] pr-2 md:min-w-[280px] sm:min-w-[175px] min-w-[125px]">
        <p className="tracking-[-1px] text-[18px] text-[#DDDDDD] capitalize">{title}</p>
      </div>
      <div className="flex items-center py-[11px] w-full">
        <div className="w-full flex items-center flex-wrap text-[18px]">{children}</div>
      </div>
    </div>
  );
}
