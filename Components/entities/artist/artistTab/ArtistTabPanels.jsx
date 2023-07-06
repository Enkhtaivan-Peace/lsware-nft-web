import React, { useEffect, useState } from 'react'
import useArtist from '../useArtist'
import RecentWorkL from 'Components/ui/loader/recent'
import ProfilePageCard from 'Components/entities/artwork/ProfilePageCard'
import { MdOutlineImageNotSupported } from "react-icons/md";
import useCommonTranslation from 'locale/useCommonTranslation';
import Pagination from "Components/ui/pagination/Pagination";
import { useRouter } from 'next/router';
import useTab from 'Components/ui/tab/useTab';
import useMyPageTranslation from 'locale/useMypageTranslation';
import Select from 'Components/ui/select/Select';

function ArtistTabPanels() {
    const { activeTabId } = useTab()
    const { data, loading, setFilterState, filterState, getAuthorArts, getListArts, artist } = useArtist()
    const { noFavoritesI18 } = useCommonTranslation()
    const { itIsEmptyI18 } = useMyPageTranslation()
    const { query } = useRouter()
    const [stype, setStype] = useState('');
    const [type, setType] = useState('');

    const paginate = (num) => {
		setFilterState(prev => ({ ...prev, page: num, stype, type }));
	};

    const {
		saleStatusI18,
		entireI18,
		projectNFTI18,
		competitionNFTI18,
		marketNFTI18,
		unsoldI18,
		saleI18
	} = useCommonTranslation();

    const [max, setMax] = useState(null);
	const [min, setMin] = useState(null);

    const options = [
        {
			text: entireI18,
			value: ""
		},
		{
			text: marketNFTI18,
			value: "market"
		},
		{
			text: projectNFTI18,
			value: "vm"
		},
		{
			text: competitionNFTI18,
			value: "competition"
		}
	];

	const options2 = [
		{
			text: saleStatusI18,
			value: ""
		},
		{
			text: entireI18,
			value: ""
		},
		{
			text: saleI18,
			value: "SELL"
		},
		{
			text: unsoldI18,
			value: "NOT_SELL"
		}
	];

    const [ chosenSelect, setChosenSelect ] = useState(options[0])
    const [ chosenSelect2, setChosenSelect2] = useState(options2[0])

    function handleSelect(select) {
        setChosenSelect(select)
		setStype(select.value);
        doSearch();
	}

	function handleSelect2(select) {
        setChosenSelect2(select)
		setType(select.value);
        doSearch();
	}

    function doSearch() {
        paginate(0);
    }

    function clearSearch(){
        setChosenSelect(options[0])
		setStype(options[0].value);
        setChosenSelect2(options2[0])
		setType(options2[0].value);
        setFilterState(prev => ({ ...prev, page: 0, stype : '', type : '' }));
    }

    useEffect(() => {
        clearSearch();
    }, [activeTabId]);

    useEffect(() => {
		if (query.id) {
			switch (activeTabId) {
				case 0:
					getAuthorArts();
					if (data && data.result) {
						setMax(data.maxPrice);
						setMin(data.minPrice);
					}
					break;
				case 1:
					getListArts();
					if (artist && artist.result) {
						setMax(artist.maxPrice);
						setMin(artist.minPrice);
					}
					break;
				default: {
					return;
				}
			}
		}
	}, [query.id, filterState]);
    
  return (
    <>

        <div className="flex gap-3 justify-end w-full pt-[50px]">
            <Select
                options={options}
                onSelect={handleSelect}
                defaultVal={chosenSelect}
                width={168}
            />
            <Select
                options={options2}
                onSelect={handleSelect2}
                defaultVal={chosenSelect2}
                width={168}
            />
        </div>

    <div className="w-full mt-[30px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
      {loading ? (
				Array.from({ length: 8 }, () => 0).map((el, index) => <RecentWorkL key={index} isMarket={true} />)
            ) : (
                data?.content?.length > 0 ? data?.content.map(( artwork, idx ) => (
                    <ProfilePageCard key={'artist-artwork-' + idx} { ...artwork } />
                )) :
                (
                    <div className="mt-8 col-span-full h-[500px] flex flex-col justify-center items-center">
						<MdOutlineImageNotSupported className="text-8xl text-[#666]" />
							{ 
                                data ? <p className="text-[#666] font-bold">{noFavoritesI18}</p>
									 : <p className="text-[#666] font-bold">{itIsEmptyI18}</p>
                            }
					</div>
                )
            )
        }
    </div>
        {
            data?.content?.length !== 0 && (
                <div className="w-full flex justify-center pt-16 pb-8">
                    <Pagination
                        toLastPage={paginate}
                        toFirstPage={paginate}
                        toPrevPage={paginate}
                        toNextPage={paginate}
                        totalPages={data?.totalPages}
                        data={data?.content}
                        current={data?.number}
                        changePage={paginate}
                    />
                </div>
            )
        }
    </>
  )
}

export default ArtistTabPanels