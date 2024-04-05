import { MailService as SendgridMailService } from '@sendgrid/mail'
import { renderDownloadLinkHtml } from '../email-templates/download-link'
import { renderComingSoonHtml } from '../email-templates/coming-soon'
import { renderPaswordResetHtml } from '../email-templates/password-reset'
import { renderTwoFactorCodeHtml } from '../email-templates/two-factor-code'
import { renderVerificationLinkHtml } from '../email-templates/verification-link'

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
      html: renderVerificationLinkHtml(verificationLink)
    })
  }

  sendTwoFactorCodeEmail = async (code: string, toEmail: string) => {
    await this.sendgridMail.send({
      subject: '2FA Code',
      from: this.fromEmail,
      to: toEmail,
      html: renderTwoFactorCodeHtml(code)
    })
  }

  sendPasswordResetEmail = async (token: string, toEmail: string) => {
    const resetLink = `${this.appUrl}/auth/new-password?token=${token}`

    await this.sendgridMail.send({
      subject: 'Reset your password',
      from: this.fromEmail,
      to: toEmail,
      html: renderPaswordResetHtml(resetLink)
    })
  }
}

export { SendgridEmail }
