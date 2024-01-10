import { SendgridEmail, SendgridClient } from '@webappboost/emails'

const sendgridClient = new SendgridClient(process.env.SENDGRID_API_KEY)
const sendgridEmailClient = new SendgridEmail(process.env.SENDGRID_API_KEY)

export { sendgridClient, sendgridEmailClient }
