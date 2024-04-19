import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from '@webappboost/ui'
import EmailLink from '@product/components/email-link'
import TwitterLink from '@product/components/twitter-link'
import SectionHeading from '@product/components/section-heading'
import { useTranslations } from 'next-intl'
import { Link } from '@product/lib/intl'

const FAQ_ITEMS = [
  {
    questionKey: 'whatIgetQuestion',
    answerKey: 'whatIgetAnswer'
  },
  {
    questionKey: 'featuresQuestion',
    answerKey: 'featuresAnswer'
  },
  {
    questionKey: 'supportQuestion',
    answerKey: 'supportAnswer'
  },
  {
    questionKey: 'librariesQuestion',
    answerKey: 'librariesAnswer'
  },
  {
    questionKey: 'appRouterQuestion',
    answerKey: 'appRouterAnswer'
  },
  {
    questionKey: 'refundQuestion',
    answerKey: 'refundAnswer'
  }
] as const

export default function LandingFAQ() {
  const t = useTranslations('Site.IndexPage.FAQ')

  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="px-safe py-6 sm:py-8 lg:py-12"
    >
      <div className="mx-auto max-w-screen-2xl px-4 md:px-8">
        <SectionHeading
          headingId="faq-title"
          title={t('title')}
          description={t.rich('description', {
            twitter: () => <TwitterLink />,
            email: () => <EmailLink />
          })}
        />

        <div className="mx-auto flex max-w-screen-sm flex-col border-t">
          <Accordion type="single" collapsible>
            {FAQ_ITEMS.map((item, index) => (
              <AccordionItem value={`faq-item-${index}`} key={item.questionKey}>
                <AccordionTrigger>
                  <span className="font-semibold transition duration-100 md:text-lg">
                    {t(item.questionKey)}
                  </span>
                </AccordionTrigger>
                <AccordionContent>
                  <p className="text-muted-foreground mb-4 text-base">
                    {t.rich(item.answerKey, {
                      docs: () => (
                        <Link
                          href="/docs/features"
                          locale="en"
                          className="text-primary font-medium underline underline-offset-4"
                        >
                          Docs
                        </Link>
                      ),
                      email: () => <EmailLink />
                    })}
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
