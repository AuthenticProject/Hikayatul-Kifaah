import { Navigate } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import type { RoleCode } from '../../types/database'

interface Props {
  roles: RoleCode[]
  children: React.ReactNode
}

export function RequireRole({ roles, children }: Props) {
  const { role } = useAuth()
  if (!role || !roles.includes(role)) return <Navigate to="/403" replace />
  return <>{children}</>
}
