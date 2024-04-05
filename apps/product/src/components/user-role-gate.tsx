'use client'

import { UserRole } from '@prisma/client'
import { useCurrentUserRole } from '@product/hooks/use-current-user-role'
import { Alert, AlertDescription, AlertTitle } from '@webappboost/ui'
import { ReactNode } from 'react'

interface UserRoleGateProps {
  children: ReactNode
  allowedRole: UserRole
}

export default function UserRoleGate({
  children,
  allowedRole
}: UserRoleGateProps) {
  const role = useCurrentUserRole()

  if (role !== allowedRole) {
    return (
      <Alert variant="destructive">
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>
          You do not have permission to view this content.
        </AlertDescription>
      </Alert>
    )
  }

  return children
}
