import useCrud from "common/axios/crud";
import useMessageFactory from "common/message/useMessageFactory";
import { useRouter } from "next/router";
import { useState } from "react";
import { apis } from "utils/libs";

const useArtist = () => {
  const { getModel } = useCrud();
  const { calcMessage } = useMessageFactory();
  const [data, setData] = useState([]);
  const [artist, setArtist] = useState([]);
  const [artistList, setArtisList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filterState, setFilterState] = useState({
    page: "0",
    stype : "",
    type : "",
    sort: "id,desc"
  });
  const router = useRouter();
  const { id } = router.query;

  async function getAuthorArts() {
    setLoading(true);
    try {
      const res = await getModel(
        apis.authorArtist +
          "/" +
          id +
          "?page=" +
          filterState.page +
          "&stype=" + filterState.stype +
          "&type=" + filterState.type +
          "&" +
          "sort=" +
          filterState.sort +
          (filterState.ownsArt ? "&" + "ownsArt=" + filterState.ownsArt : "") +
          (filterState.rights ? "&" + "rights=" + filterState.rights : "") +
          (filterState.currency ? "&" + "currency=" + filterState.currency : "")
      );
      setData(res?.result);
    } catch (e) {
      const msg = calcMessage(e?.response?.status);
      return msg;
    } finally {
      setLoading(false);
    }
  }
  async function getListArts() {
    setLoading(true);
    try {
      const res = await getModel(
        apis.listedArtist +
          "/" +
          id +
          "?page=" +
          filterState.page +
          "&stype=" + filterState.stype +
          "&type=" + filterState.type +
          "&" +
          "sort=" +
          filterState.sort +
          (filterState.ownsArt ? "&" + "ownsArt=" + filterState.ownsArt : "") +
          (filterState.rights ? "&" + "rights=" + filterState.rights : "") +
          (filterState.currency ? "&" + "currency=" + filterState.currency : "")
      );
      setData(res?.result);
    } catch (e) {
      const msg = calcMessage(e?.response?.status);
      return msg;
    } finally {
      setLoading(false);
    }
  }
  async function getHeartedArts() {
    setLoading(true);
    try {
      const res = await getModel(
        apis.heartedArtist +
          "/" +
          id +
          "?page=" +
          filterState.page +
          "&" +
          "sort=" +
          filterState.sort +
          (filterState.ownsArt ? "&" + "ownsArt=" + filterState.ownsArt : "") +
          (filterState.rights ? "&" + "rights=" + filterState.rights : "") +
          (filterState.currency ? "&" + "currency=" + filterState.currency : "")
      );
      setData(res?.result);
    } catch (e) {
      const msg = calcMessage(e?.response?.status);
      return msg;
    } finally {
      setLoading(false);
    }
  }
  async function getArtist(artistId) {
    setLoading(true);
    try {
      const res = await getModel(apis.artist + "/" + artistId);
      setArtist(res);
    } catch (e) {
      const msg = calcMessage(e?.response?.status);
      return msg;
    } finally {
      setLoading(false);
    }
  }

  async function getArtists(queryString) {
    setLoading(true)
    try {
      const res = await getModel(apis.artist + queryString )
      setArtisList(res)
    } catch(e) {
      const msg = calcMessage(e?.response?.status)
      return msg
    } finally {
      setLoading(false)
    }
  }

  return {
    getArtists,
    getAuthorArts,
    getHeartedArts,
    getListArts,
    data,
    loading,
    setFilterState,
    filterState,
    getArtist,
    setArtist,
    artist,
    artistList
  };
};

export default useArtist;
