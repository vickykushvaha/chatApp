import React from 'react'
import styles from './homePage.module.css'

function UserProfile({ userProfile }) {
  return (
    <div 
      className={`
        ${styles.userContainer_main} 
        flex items-center gap-3
      `}
    >
      <div className="avatar avatar-online">
        <div className="
          rounded-full 
          bg-blue-500 text-white 
          flex items-center justify-center

          w-12 h-12 text-2xl
          max-sm:w-10 max-sm:h-10 max-sm:text-lg
        ">
          <span className="select-none font-semibold">
            {userProfile?.fullName
              ?.split(" ")
              ?.map(word => word[0]?.toUpperCase())
              ?.join("")}
          </span>
        </div>
      </div>

     
      <p className="text-white font-semibold max-sm:text-sm">
        {userProfile?.fullName}
      </p>
    </div>
  )
}

export default UserProfile
