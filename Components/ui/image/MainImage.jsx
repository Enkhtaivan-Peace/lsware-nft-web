import React from 'react'

function MainImage({ src, height }) {
    const style = {
        height: height || 'auto'
    }
  return (
    <div style={style} className='masked'>
        <img src={src} className='relative object-cover' alt='img' width={'100%'} height={'100%'} />
    </div>
  )
}

export default MainImage