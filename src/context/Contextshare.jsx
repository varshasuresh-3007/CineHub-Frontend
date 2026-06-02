import React, { createContext, useState } from 'react'

export const searchKeyContext = createContext(null)

const Contextshare = ({ children }) => {
  const [searchKey, setSearchKey] = useState("")

  return (
    <searchKeyContext.Provider value={{ searchKey, setSearchKey }}>
      {children}
    </searchKeyContext.Provider>
  )
}

export default Contextshare
