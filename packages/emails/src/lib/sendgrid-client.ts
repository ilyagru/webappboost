import SendgridClient from '@sendgrid/client'
import { Contact } from '../types'

class SendgridEmailClient {
  constructor(apiKey: string) {
    this.sendgrindClient.setApiKey(apiKey)
  }

  private sendgrindClient = SendgridClient

  addContactsToMarketingLists(contacts: Contact[], listIds: string[]) {
    return this.sendgrindClient.request({
      url: `/v3/marketing/contacts`,
      method: 'PUT',
      body: {
        list_ids: listIds,
        contacts
      }
    })
  }
}

export { SendgridEmailClient }
