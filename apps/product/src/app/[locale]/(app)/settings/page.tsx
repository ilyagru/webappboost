import ProfileForm from '@product/components/forms/profile-form'
import { H3, Separator } from '@webappboost/ui'

export default function SettingsPage() {
  return (
    <div className="flex max-w-screen-md flex-1 flex-col gap-4 p-4 md:gap-6 md:p-6">
      <div>
        <H3 className="text-lg font-medium">Settings</H3>
        <p className="text-muted-foreground text-sm">
          Update your account and profile settings.
        </p>
      </div>

      <Separator />

      <ProfileForm />
    </div>
  )
}
