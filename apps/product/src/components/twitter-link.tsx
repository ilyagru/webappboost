import config from '@product/config'

export default function TwitterLink() {
  const twitterHref = `https://twitter.com/${config.social.twitter}`

  return (
    <a
      href={twitterHref}
      className="text-primary font-medium underline underline-offset-4"
      target="_blank"
    >
      Twitter
    </a>
  )
}
