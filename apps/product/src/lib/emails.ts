import { SendgridEmailClient } from '@webappboost/emails'

const emailClient = new SendgridEmailClient(process.env.SENDGRID_API_KEY)

export default emailClient
