import { MailService as SendgridMailService } from '@sendgrid/mail'
import { render } from '@react-email/components'
import PaswordReset from '../templates/auth/password-reset'
import TwoFactorCode from '../templates/auth/two-factor-code'
import VerificationLink from '../templates/auth/verification-link'
import NewSubscription from '../templates/payments/new-subscription'
import SubscriptionCancel from '../templates/payments/subscription-cancel'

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

  sendVerificationEmail = async (token: string, toEmail: string) => {
    const verificationUrl = `${this.appUrl}/auth/verify?token=${token}`

    await this.sendgridMail.send({
      subject: 'Confirm your email',
      from: this.fromEmail,
      to: toEmail,
      html: await render(VerificationLink({ verificationUrl }))
    })
  }

  sendTwoFactorCodeEmail = async (code: string, toEmail: string) => {
    await this.sendgridMail.send({
      subject: '2FA Code',
      from: this.fromEmail,
      to: toEmail,
      html: await render(TwoFactorCode({ code }))
    })
  }

  sendPasswordResetEmail = async (token: string, toEmail: string) => {
    const resetUrl = `${this.appUrl}/auth/new-password?token=${token}`

    await this.sendgridMail.send({
      subject: 'Reset your password',
      from: this.fromEmail,
      to: toEmail,
      html: await render(PaswordReset({ resetUrl }))
    })
  }

  async sendNewSubscriptionEmail(subject: string, toEmail: string) {
    return this.sendgridMail.send({
      subject,
      to: toEmail,
      from: this.fromEmail,
      html: await render(NewSubscription())
    })
  }

  async sendSubscriptionCancelEmail(subject: string, toEmail: string) {
    return this.sendgridMail.send({
      subject,
      to: toEmail,
      from: this.fromEmail,
      html: await render(SubscriptionCancel())
    })
  }
}

export { SendgridEmail }
