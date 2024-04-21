import { MailService as SendgridMailService } from '@sendgrid/mail'
import { render } from '@react-email/components'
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
    downloadUrl: string,
    subject: string,
    toEmail: string,
    {
      templateId,
      unsubscribeGroupIds
    }: { templateId: string; unsubscribeGroupIds: number[] }
  ) {
    return this.sendgridMail.send({
      subject,
      to: toEmail,
      from: this.fromEmail,
      templateId,
      dynamicTemplateData: {
        downloadButtonUrl: downloadUrl,
        docsUrl: new URL('/docs', this.appUrl).toString(),
        faqUrl: new URL('/#faq', this.appUrl).toString()
      },
      asm: {
        groupId: unsubscribeGroupIds[0],
        groupsToDisplay: unsubscribeGroupIds
      }
    })
  }

  sendComingSoonEmail(
    subject: string,
    toEmail: string,
    { unsubscribeGroupIds }: { unsubscribeGroupIds: number[] }
  ) {
    return this.sendgridMail.send({
      subject,
      to: toEmail,
      from: this.fromEmail,
      html: renderComingSoonHtml(),
      asm: {
        groupId: unsubscribeGroupIds[0],
        groupsToDisplay: unsubscribeGroupIds
      }
    })
  }

  sendVerificationEmail = async (token: string, toEmail: string) => {
    const verificationUrl = `${this.appUrl}/auth/verify?token=${token}`

    await this.sendgridMail.send({
      subject: 'Confirm your email',
      from: this.fromEmail,
      to: toEmail,
      html: render(VerificationLink({ verificationUrl }))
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
    const resetUrl = `${this.appUrl}/auth/new-password?token=${token}`

    await this.sendgridMail.send({
      subject: 'Reset your password',
      from: this.fromEmail,
      to: toEmail,
      html: render(PaswordReset({ resetUrl }))
    })
  }
}

export { SendgridEmail }
