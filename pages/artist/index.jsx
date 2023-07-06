import React from 'react'
import Container from 'Components/ui/containers/Container'
import ArtistBanner from 'Components/entities/artist/ArtistBanner'
import dynamic from "next/dynamic";
const ClientSideArtists = dynamic(() => import("Components/entities/artist/ArtistList"),{ ssr: false });

function ArtistPage() {
  return (
      <Container>
          <ArtistBanner />
          <ClientSideArtists />
      </Container>
  )
}

export default ArtistPage