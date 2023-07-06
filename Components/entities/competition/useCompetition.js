import useCrud from "common/axios/crud";
import { useGlobalContext } from "common/global/useGlobalContext";
import useMessageFactory from "common/message/useMessageFactory";
import React, { useState } from "react";
import { apis } from "utils/libs";
import { useArtworkContext } from "../artwork/useArtworkContext";

function useCompetition() {
  const [banners, setBanners] = useState([]);
  const { 
    setGlobalLoading, 
    competitionSettings, 
    setCompetitionSettings 
  } = useGlobalContext();
  const { getModel, postModel } = useCrud();
  const { calcMessage } = useMessageFactory();
  const {
    competitionArtworks,
    setCompetitionArtworks,
    artPagination,
    setArtPagination,
    competitions,
    setCompetitions
  } = useArtworkContext();

  async function getCompetitions() {
    setGlobalLoading(true);
    try {
      const res = await getModel(apis.competitions);
      setCompetitions(res);
      return res?.result;
    } catch (e) {
      if (e?.response.status) {
        return calcMessage(e?.response.status);
      }
      throw new Error(e);
    } finally {
      setGlobalLoading(false);
    }
  }
  async function getCompetitionsBanners() {
    try {
      const res = await getModel(apis.competitionsBanners);
      setBanners(res);
      return res?.result;
    } catch (e) {
      if (e?.response.status) {
        return calcMessage(e?.response.status);
      }
      throw new Error(e);
    }
  }

  async function getCompetitionArtworks(data ,isProtected = false) {
    setGlobalLoading(true);
    try {
      const res = await postModel(apis.allArtworks, data, isProtected);
      setCompetitionArtworks(res?.data);
      return res?.result;
    } catch (e) {
      if (e?.response.status) {
        return calcMessage(e?.response.status);
      }
      throw new Error(e);
    } finally {
      setGlobalLoading(false);
    }
  }

  async function getCompetitionSettings() {
        setGlobalLoading(true)
    try {
      const res = await getModel(apis.competitionSettings)
      setCompetitionSettings(res?.result)
      return res
    } catch(e) {
      if(e?.response.status) {
        return calcMessage(e?.response.status)
      }
    } finally {
        setGlobalLoading(false)
    }
  }

  return {
    competitionArtworks,
    getCompetitions,
    artPagination,
    setArtPagination,
    competitions,
    getCompetitionArtworks,
    getCompetitionsBanners,
    banners,
    competitionSettings, 
    getCompetitionSettings
  };
}

export default useCompetition;
