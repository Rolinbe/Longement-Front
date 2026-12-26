import { createContext, useContext } from 'react'

const AppContext = createContext(null)

export function useAppContext() {
  const context = useContext(AppContext)
  if (!context) throw new Error('useAppContext doit être utilisé dans AppContext.Provider')
  return context
}

export default AppContext
