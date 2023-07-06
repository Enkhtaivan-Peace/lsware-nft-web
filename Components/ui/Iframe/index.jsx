import React, { useEffect, useRef } from 'react';

const IFrame = ({ src }) => {
  const iframeRef = useRef(null);

  useEffect(() => {
    const iframe = iframeRef.current;

    if(iframe) {
        const resizeIframe = () => {
            iframe.style.height = iframe?.contentWindow?.document.body.scrollHeight + 100 + 'px';
        };
        
        const handleLoad = () => {
            resizeIframe();
            if(iframe?.contentWindow) iframe.contentWindow?.addEventListener('resize', resizeIframe);
        };

        iframe.addEventListener('load', handleLoad);
        
        return () => {
            iframe.removeEventListener('load', handleLoad);
            iframe?.contentWindow?.removeEventListener('resize', resizeIframe);
        };
    }
}, [src]);

  return (
    <iframe
      ref={iframeRef}
      srcDoc={src}
      frameBorder="0"
      scrolling="no"
      style={{ width: '100%', display: 'block' }}
    />
  );
};

export default IFrame;
