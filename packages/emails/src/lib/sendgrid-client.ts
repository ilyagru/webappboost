'use server'

import { Client as SendgridClient } from '@sendgrid/client'
import { Contact } from '../types'

class SendgridEmailClient {
  constructor(apiKey: string) {
    this.sendgridClient.setApiKey(apiKey)
  }

  private sendgridClient = new SendgridClient()

  addContactsToMarketingLists(contacts: Contact[], listIds: string[]) {
    return this.sendgridClient.request({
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
