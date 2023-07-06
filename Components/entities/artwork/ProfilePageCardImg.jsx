/**
 * @createdBy duka
 */
import { PlayCircle, VolumeUp } from "@mui/icons-material";
import ProfilePage from "./ProfilePage";
import { useEffect, useRef, useState } from "react";

const ProfilePageCardImg = ({
  imageUrl,
  auction,
  def,
  thumbnail,
  name,
  isAuction,
  fileType
}) => {
  const [isHover, setIsHover] = useState(false);
  const [isHeighter, setIsHeighter] = useState(false);
  const [imgWidth, setImgWidth] = useState(0);
  const [containerWidth, setContainerWidth] = useState(0);
  const [containerHeight, setContainerHeight] = useState(0);
  const [imgHeight, setImgHeight] = useState(0);
  const imageRef = useRef();
  const videoRef = useRef();
  const containerRef = useRef();

  useEffect(() => {
    if (typeof window !== undefined) {
      if (containerRef.current) {
        setContainerHeight(containerRef.current.offsetHeight);
        setContainerWidth(containerRef.current.offsetWidth);
      }
    }
  }, [isHeighter]);

  const onLoadImg = ({ target: img }) => {
    if (imageRef) {
      if (img.offsetWidth > img.offsetHeight) {
        setIsHeighter(false);
      } else {
        setIsHeighter(true);
      }
    }
    setImgWidth(img.offsetWidth);
    setImgHeight(img.offsetHeight);
  };

  const onLoadVideo = () => {
    if (videoRef.current && fileType === "VIDEO") {
      if (videoRef.current.videoWidth > videoRef.current.videoHeight) {
        setIsHeighter(false);
      } else {
        setIsHeighter(true);
      }
      setImgWidth(videoRef.current.videoWidth);
      setImgHeight(videoRef.current.videoHeight);
    }
  };
  
  useEffect(() => {
    if (videoRef.current && fileType === "VIDEO") {
      setImgWidth(videoRef.current.videoWidth);
      setImgHeight(videoRef.current.videoHeight);
    }
  }, [videoRef, videoRef.current]);
  
  return (
    <>
      <div
        onMouseEnter={() => setIsHover(true)}
        onMouseLeave={() => setIsHover(false)}
        ref={containerRef}
        className={`${
          !thumbnail && "bg-white"
        }  relative h-full w-full cursor-pointer `}>
        {isAuction && <ProfilePage auction={auction} />}
        {fileType === "VIDEO" ? (
          <div
            className={`flex justify-center items-center ${
              isHover && "rounded-[24px]"
            } overflow-hidden  w-full h-full object-cover`}>
            <video
              className={` relative rounded-t-2xl z-0 ${
                isHover && "rounded-[24px]"
              } transform transition duration-500 object-cover`}
              src={imageUrl ? imageUrl : def}
              loop
              autoPlay
              muted
              style={{
                height: imgHeight
                  ? isHover
                    ? isHeighter
                      ? "100%"
                      : `${imgHeight}px`
                    : "100%"
                  : "min-content",
                width: imgWidth
                  ? isHover
                    ? isHeighter
                      ? "100%"
                      : `${imgWidth}px`
                    : "100%"
                  : "min-content",
                overflow: "hidden",
                transition: "all 0.3s ease-in-out",
                background: "white"
              }}
              ref={videoRef}
              onLoadedData={onLoadVideo}
              alt={name}>
              <source
                src={imageUrl ? imageUrl : def}
                type="video"
                style={{
                  height: imgHeight
                    ? isHover
                      ? isHeighter
                        ? "100%"
                        : `${imgHeight}px`
                      : "100%"
                    : "min-content",
                  width: imgWidth
                    ? isHover
                      ? !isHeighter
                        ? "min-content"
                        : `${imgWidth}px`
                      : "100%"
                    : "min-content",
                  overflow: "hidden",
                  transition: "all 0.3s ease-in-out",
                  background: "white"
                }}
              />
            </video>
            <div className="absolute AUDIO bottom-0 left-[6px]  p-2">
              <PlayCircle
                style={{ width: "24px", height: "24px" }}
                className="w-[24px] h-[24px]"
              />
            </div>
          </div>
        ) : fileType === "AUDIO" ? (
          <div
            className={`flex justify-center items-center ${
              isHover && "rounded-[24px]"
            } overflow-hidden  w-full h-full object-cover`}>
            <img
              className={` relative rounded-t-2xl z-0 ${
                isHover && "rounded-[24px]"
              } transform transition duration-500 object-cover`}
              src={thumbnail ? thumbnail : def}
              alt="work1"
              onLoad={onLoadImg}
              ref={imageRef}
              style={{
                height: imgHeight
                  ? isHover
                    ? isHeighter
                      ? `100%`
                      : `${
                          (imgHeight * 100) / containerHeight +
                          imgHeight / containerHeight
                        }%`
                    : `100%`
                  : "min-content",
                width: imgWidth
                  ? isHover
                    ? !isHeighter
                      ? `100%`
                      : `${
                          (imgWidth * 100) / containerWidth +
                          imgWidth / containerWidth
                        }%`
                    : `100%`
                  : "min-content",
                overflow: "hidden",
                transition: "all 0.3s ease-in-out"
              }}
            />
            <div className="absolute AUDIO bottom-0 left-[6px]  p-2">
              <VolumeUp
                style={{ width: "24px", height: "24px" }}
                className="w-[24px] h-[24px]"
              />
            </div>
          </div>
        ) : (
          <div
            className={`flex justify-center items-center h-full object-cover
            `}>
            <img
              className={` relative rounded-t-2xl z-0 ${
                isHover && "rounded-[24px]"
              } transform transition duration-500  object-cover
              `}
              src={thumbnail ? thumbnail : def}
              onLoad={onLoadImg}
              alt="work1"
              ref={imageRef}
              style={{
                height: imgHeight
                  ? isHover
                    ? isHeighter
                      ? `100%`
                      : `${
                          (imgHeight * 100) / containerHeight +
                          imgHeight / containerHeight
                        }%`
                    : `100%`
                  : "min-content",
                width: imgWidth
                  ? isHover
                    ? !isHeighter
                      ? `100%`
                      : `${
                          (imgWidth * 100) / containerWidth +
                          imgWidth / containerWidth
                        }%`
                    : `100%`
                  : "min-content",
                overflow: "hidden",
                transition: "all 0.3s ease-in-out"
              }}
            />
          </div>
        )}
      </div>
    </>
  );
};

export default ProfilePageCardImg;