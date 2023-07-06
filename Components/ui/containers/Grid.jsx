import React from 'react'

function MainGrid({ children }) {

    const style = {
        display: 'grid',
        height: 'fit-content',
        gap: '30px',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))'
    }

  return (
    <div style={style}>{ children }</div>
  )
}

export default MainGrid