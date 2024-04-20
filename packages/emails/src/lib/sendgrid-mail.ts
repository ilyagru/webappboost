import { MailService as SendgridMailService } from '@sendgrid/mail'
import { render } from '@react-email/components'
import { renderDownloadLinkHtml } from '../templates/download-link'
import { renderComingSoonHtml } from '../templates/coming-soon'
import PaswordReset from '../templates/auth/password-reset'
import TwoFactorCode from '../templates/auth/two-factor-code'
import VerificationLink from '../templates/auth/verification-link'

// Learn more: https://github.com/sendgrid/sendgrid-nodejs/tree/main/packages/mail

class SendgridEmail {
  constructor(apiKey: string, appUrl: string, fromEmail: string) {
    this.sendgridMail.setApiKey(apiKey)
    this.appUrl = appUrl
    this.fromEmail = fromEmail
  }

  private sendgridMail = new SendgridMailService()

  private appUrl: string

  private fromEmail: string

  sendDownloadLinkEmail(
    downloadLink: string,
    subject: string,
    toEmail: string
  ) {
    return this.sendgridMail.send({
      subject,
      to: toEmail,
      from: this.fromEmail,
      html: renderDownloadLinkHtml(downloadLink)
    })
  }

  sendComingSoonEmail(subject: string, toEmail: string) {
    return this.sendgridMail.send({
      subject,
      to: toEmail,
      from: this.fromEmail,
      html: renderComingSoonHtml()
    })
  }

  sendVerificationEmail = async (token: string, toEmail: string) => {
    const verificationLink = `${this.appUrl}/auth/verify?token=${token}`

    await this.sendgridMail.send({
      subject: 'Confirm your email',
      from: this.fromEmail,
      to: toEmail,
      html: render(VerificationLink({ verificationLink }))
    })
  }

  sendTwoFactorCodeEmail = async (code: string, toEmail: string) => {
    await this.sendgridMail.send({
      subject: '2FA Code',
      from: this.fromEmail,
      to: toEmail,
      html: render(TwoFactorCode({ code }))
    })
  }

  sendPasswordResetEmail = async (token: string, toEmail: string) => {
    const resetLink = `${this.appUrl}/auth/new-password?token=${token}`

    await this.sendgridMail.send({
      subject: 'Reset your password',
      from: this.fromEmail,
      to: toEmail,
      html: render(PaswordReset({ resetLink }))
    })
  }
}

export { SendgridEmail }
