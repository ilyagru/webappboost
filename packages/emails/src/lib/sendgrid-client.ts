'use server'

import { Client as SendgridEmailClient } from '@sendgrid/client'
import { Contact } from '../types'

class SendgridClient {
  constructor(apiKey: string) {
    this.sendgridClient.setApiKey(apiKey)
  }

  private sendgridClient = new SendgridEmailClient()

  async addContactsToMarketingLists(contacts: Contact[], listIds: string[]) {
    // TODO: remove console
    console.log('sendgrid-client: contacts, listIds', contacts, listIds)

    await this.sendgridClient.request(
      {
        url: `/v3/marketing/contacts`,
        method: 'PUT',
        body: {
          list_ids: listIds,
          contacts
        }
      },
      (error, res) => {
        console.log(
          'sendgrid-client: addContactsToMarketingLists callback ',
          error,
          res,
          JSON.stringify(error),
          JSON.stringify(res)
        )
      }
    )
  }
}

export { SendgridClient }
