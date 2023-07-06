/**
 * @createdBy Phill Anderson 2022/12/27
 */
import useCommonTranslation from "locale/useCommonTranslation";
import { useRouter } from "next/router";
import React, { createContext, useState, useContext, useEffect } from "react";

const ArtworkContext = createContext({});

const ArtworkProvider = ({ children }) => {
  const { sortI18 } = useCommonTranslation();
  const { locale } = useRouter();
  const [coverNotImageFile, setCoverNotImageFile] = useState();
  const [tenSecTemp, setTenSecTemp] = useState();
  const [recommendedArtworks, setRecommendedArtworks] = useState([]);
  const [mostLikedArtworks, setMostLikedArtworks] = useState([]);
  const [artworksByCatName, setArtworksByCatName] = useState([]);
  const [artworksByFavorited, setArtworksByFavorited] = useState([]);
  const [artworksByStocked, setArtworksByStocked] = useState([]);
  const [artworksByOnsale, setArtworksByOnsale] = useState([]);
  const [artworkCategories, setArtworkCategories] = useState([]);
  const [artworkRights, setArtworkRights] = useState([]);
  const [artworkUpdate, setArtworkUpdate] = useState([]);
  const [marketArts, setMarketArts] = useState(null);
  const [competitionArtworks, setCompetitionArtworks] = useState([]);
  const [competitions, setCompetitions] = useState([]);
  const [artworkRandomIds, setArtworkRandomIds] = useState([]);
  const [marketArtQueryStr, setMarketArtQueryStr] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [ownedArtworks, setOwnedArtworks] = useState([]);
  const [artworksPending, setArtworksPending] = useState([]);
  const [filterTerm, setFilterTerm] = useState({
    checkOwnsArt: false,
    checkAllRights: false,
    currency: null
  });
  const [sortTerms, setSortTerms] = useState({
    title: sortI18,
    value: 'random',
    isShow: false
  });
  const [deletionArtwork, setDeletionArtwork] = useState({
    deletedPendingArtwork: null,
    deletedArtwork: false
  });

  const [artworkLoading, setArtworkLoading] = useState({
    recommendedArtLoading: false,
    mostLikedArtLoading: false,
    recentArtLoading: false,
    artworkCategoryLoading: false,
    artworkByCategoryLoading: false,
    artworksByFavoritedLoading: false,
    artworksByStockedLoading: false,
    artworksByOnsaleLoading: false,
    marketArtsLoading: false,
    mainArtworkLoading: false
  });

  const [artPagination, setArtPagination] = useState({
    page: 1,
    size: 8
  });

  useEffect(() => {
    setSortTerms((prev) => ({ ...prev, title: sortI18 }));
  }, [locale]);

  return (
    <ArtworkContext.Provider
      value={{
        recommendedArtworks,
        setRecommendedArtworks,
        mostLikedArtworks,
        setMostLikedArtworks,
        artworkLoading,
        setArtworkLoading,
        artworkCategories,
        setArtworkCategories,
        artworksByCatName,
        setArtworksByCatName,
        artworkRights,
        setArtworkRights,
        artworksByFavorited,
        setArtworksByFavorited,
        artworksByStocked,
        setArtworksByStocked,
        artworksByOnsale,
        setArtworksByOnsale,
        artPagination,
        setArtPagination,
        marketArts,
        setMarketArts,
        artworkRandomIds,
        setArtworkRandomIds,
        marketArtQueryStr,
        setMarketArtQueryStr,
        selectedCategory,
        setSelectedCategory,
        filterTerm,
        setFilterTerm,
        sortTerms,
        setSortTerms,
        ownedArtworks,
        setOwnedArtworks,
        artworksPending,
        setArtworksPending,
        competitionArtworks,
        setCompetitionArtworks,
        competitions,
        setCompetitions,
        deletionArtwork,
        setDeletionArtwork,
        artworkUpdate,
        setArtworkUpdate,
        coverNotImageFile,
        setCoverNotImageFile,
        tenSecTemp,
        setTenSecTemp,
      }}>
      {children}
    </ArtworkContext.Provider>
  );
};

const useArtworkContext = () => useContext(ArtworkContext);

export { ArtworkContext, ArtworkProvider, useArtworkContext };
