import config from '@product/config'

export default function EmailLink() {
  const emailHref = `mailto:${config.supportEmail}?subject=Enquiry%20via%20${config.appName}.com`

  return (
    <a
      href={emailHref}
      target="_blank"
      className="text-primary font-medium underline underline-offset-4"
    >
      Email
    </a>
  )
}
