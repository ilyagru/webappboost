import UserRoleGate from '@product/components/user-role-gate'
import { UserRole } from '@webappboost/database'
import {
  Alert,
  AlertDescription,
  AlertTitle,
  H3,
  Separator
} from '@webappboost/ui'

export default function SettingsPage() {
  return (
    <div className="flex max-w-screen-md flex-1 flex-col gap-4 p-4 md:gap-6 md:p-6">
      <div>
        <H3 className="text-lg font-medium">Admin</H3>
        <p className="text-muted-foreground text-sm">
          Only admins can see this page.
        </p>
      </div>

      <Separator />

      <UserRoleGate allowedRole={UserRole.ADMIN}>
        <Alert>
          <AlertTitle>Success</AlertTitle>
          <AlertDescription>
            You have permissions to see this content.
          </AlertDescription>
        </Alert>
      </UserRoleGate>
    </div>
  )
}
