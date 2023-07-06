import React from 'react'
import Container from 'Components/ui/containers/Container'
import ArtistBanner from 'Components/entities/artist/ArtistBanner'
import dynamic from "next/dynamic";
import Seo from 'common/seo/Seo';
const ClientSideArtists = dynamic(() => import("Components/entities/artist/ArtistList"),{ ssr: false });

function ArtistPage() {
  return (
      <>
        <Seo title="Artist"/>
        <Container>
            <ArtistBanner />
            <ClientSideArtists />
        </Container>
      </>
  )
}

export default ArtistPage