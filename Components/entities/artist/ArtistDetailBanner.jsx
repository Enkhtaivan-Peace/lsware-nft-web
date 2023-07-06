import useCommonTranslation from "locale/useCommonTranslation"

function ArtistDetailBanner({ artist }) {
  const {submenu_artist} = useCommonTranslation();
   
  return (
    <div className="flex flex-col items-center w-full relative">
    <h1 className="text-[24px] text-center text-[#E0E6E8] font-[500] -tracking-[0.36px]">
        {submenu_artist}
    </h1>
    <div className="relative container bg-slate-400 rounded-[5px] overflow-hidden">
        <img src={ artist?.result?.bgFileUrl } width={1410} height={300} alt='artist-banner-image' className="object-cover h-[240px]"/>
    </div>
  </div>
  )
}

export default ArtistDetailBanner