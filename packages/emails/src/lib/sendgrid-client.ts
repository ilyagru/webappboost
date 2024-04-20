import { Client as SendgridEmailClient } from '@sendgrid/client'
import { Contact } from '../types'

// Learn more: https://github.com/sendgrid/sendgrid-nodejs/tree/main/packages/client

class SendgridClient {
  constructor(apiKey: string) {
    this.sendgridClient.setApiKey(apiKey)
  }

  private sendgridClient = new SendgridEmailClient()

  async addContactsToMarketingLists(contacts: Contact[], listIds: string[]) {
    await this.sendgridClient.request({
      url: `/v3/marketing/contacts`,
      method: 'PUT',
      body: {
        list_ids: listIds,
        contacts
      }
    })
  }
}

export { SendgridClient }
