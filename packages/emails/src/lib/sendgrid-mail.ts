'use server'

import { MailService as SendgridMailService } from '@sendgrid/mail'
import { renderDownloadLinkHtml } from '../email-templates/download-link'
import { renderComingSoonHtml } from '../email-templates/coming-soon'

class SendgridEmail {
  constructor(apiKey: string) {
    this.sendgridMail.setApiKey(apiKey)
  }

  private sendgridMail = new SendgridMailService()

  sendDownloadLinkEmail(
    downloadLink: string,
    subject: string,
    to: string,
    from: string
  ) {
    // TODO: remove console
    console.log('sendgrid-mail: downloadLink', downloadLink, subject, to, from)

    return this.sendgridMail.send(
      {
        subject,
        to,
        from,
        html: renderDownloadLinkHtml(downloadLink)
      },
      undefined,
      (error, res) => {
        console.log(
          'sendgrid-mail: downloadLink callback ',
          error,
          res,
          JSON.stringify(error),
          JSON.stringify(res)
        )
      }
    )
  }

  sendComingSoonEmail(subject: string, to: string, from: string) {
    console.log('sendgrid-mail: comingsoon', subject, to, from)

    return this.sendgridMail.send(
      {
        subject,
        to,
        from,
        html: renderComingSoonHtml()
      },
      undefined,
      (error, res) => {
        console.log(
          'sendgrid-mail: comingsoon callback ',
          error,
          res,
          JSON.stringify(error),
          JSON.stringify(res)
        )
      }
    )
  }
}

export { SendgridEmail }
