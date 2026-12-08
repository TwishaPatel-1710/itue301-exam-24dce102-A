import { createContext, useContext, useState } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState({
    customer: null,
    token: null,
    role: null,
  })

  function login(customer, token, role) {
    setAuth({ customer, token, role })
  }

  function logout() {
    setAuth({
      customer: null,
      token: null,
      role: null,
    })
  }

  return (
    <AuthContext.Provider value={{ ...auth, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const authContext = useContext(AuthContext)

  if (authContext === null) {
    throw new Error('useAuth must be used inside an AuthProvider')
  }

  return authContext
}
