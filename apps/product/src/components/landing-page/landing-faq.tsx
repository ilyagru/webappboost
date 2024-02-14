import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from '@webappboost/ui'
import EmailLink from '@product/components/email-link'
import TwitterLink from '@product/components/twitter-link'
import SectionHeading from '@product/components/section-heading'

const faqItems = [
  {
    question: 'What do I get exactly?',
    answer:
      "You will get access to the private GitHub repo with a fully customisable production-ready bolierplate code to get started quickly. Once you have piurchased it, it's yours, and it includes everything you need to launch your next big project."
  },
  {
    question: 'I need support. Can you help?',
    answer: (
      <>
        Sure. You can reach out to me via <EmailLink /> and I will do my best to
        help unstuck you.
      </>
    )
  },
  {
    question: 'What versions of libraries do you use?',
    answer:
      "Latest. All projects dependencies are updated regularly, so it's always fresh."
  },
  {
    question: 'Do you support App Router in Next.js',
    answer:
      'Yes. The app implements all the latest features from Next.js v13 and v14.'
  },
  {
    question: 'Can I request a refund?',
    answer: (
      <>
        Given the non-returnable nature of this project, refunds are typically
        not provided once access has been redeemed. But I will try to make it
        possible in extreme cases. Feel free to reach out to me via{' '}
        <EmailLink />.
      </>
    )
  }
]

export default function LandingFAQ() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="px-safe py-6 sm:py-8 lg:py-12"
    >
      <div className="mx-auto max-w-screen-2xl px-4 md:px-8">
        <SectionHeading
          headingId="faq-title"
          title="Frequently asked questions"
          description={
            <>
              Need more information? Don&rsquo;t hesitate to get in touch with
              me through <TwitterLink /> or <EmailLink />.
            </>
          }
        />

        <div className="mx-auto flex max-w-screen-sm flex-col border-t">
          <Accordion type="single" collapsible>
            {faqItems.map((item, index) => (
              <AccordionItem value={`faq-item-${index}`} key={item.question}>
                <AccordionTrigger>
                  <span className="font-semibold transition duration-100 md:text-lg">
                    {item.question}
                  </span>
                </AccordionTrigger>
                <AccordionContent>
                  <p className="text-muted-foreground mb-4 text-base">
                    {item.answer}
                  </p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
