// import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {  faUser } from '@fortawesome/free-solid-svg-icons'

const PlayListCArd = () => {
  return (
    <div>
        <div >
             <FontAwesomeIcon icon={faUser} />
        </div>
        <div>
            <h2>MyPlayList</h2>
            <p>Playlist {"User"}</p>
        </div>
        <div>
            <h1>lets find someone to follow</h1>
            <p>lets find someone to follow</p>
            <button>Browse </button>
        </div>
    </div>
  )
}

export default PlayListCArd