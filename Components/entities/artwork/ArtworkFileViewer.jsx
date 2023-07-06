import React from 'react'
import Link from "next/link";
import { PlayCircle } from "@mui/icons-material";
import { VolumeUp } from "@mui/icons-material";

function ArtworkFileViewer({ artwork, square, width, height }) {

  return (
    <div className="relative cursor-pointer flex justify-center w-full lg:max-h-[265px]">
    {artwork?.artworkFileType !== "IMAGE" ? (
      artwork?.artworkFileType === "VIDEO" ? (
        <div className="relative h-full w-full">
          <video
            className={`w-full h-full rounded-xl object-cover  bg-white`}
            src={artwork?.artworkImageUrl }
            loop
            autoPlay
            muted
            alt={artwork.artworkImageUrl}>
            <source
              src={artwork?.artworkImageUrl }
              type="video"
            />
          </video>
          <div className="absolute AUDIO bottom-0 left-[2px] p-1">
            <PlayCircle
              style={{ width: "10px", height: "10px" }}
            />
          </div>
        </div>
      ) : (
        <>
          <img
            src={artwork?.artwork3xThumbnail || artwork?.thumbnailUrl3x || '/art1.jpg'}
            width={ width ? `${width}px` :  "100%"}
            height={ height ? `${height}px` :  "100%"}
            className={`rounded-xl object-cover ${ square ? 'aspect-square': 'aspect-video'}`}
            alt=""
          />
          <div className="absolute AUDIO bottom-0 left-[2px] p-1">
            <VolumeUp
              style={{ width: "10px", height: "10px" }}
            />
          </div>
        </>
      )
    ) : (
      <img
        src={artwork?.artwork3xThumbnail || artwork?.artwork3xThumbnail || '/art1.jpg'}
        width="100%"
        height="100%"
        className="w-full h-full rounded-xl object-cover"
        alt=""
      />
    )}
  </div>
  )
}

export default ArtworkFileViewer