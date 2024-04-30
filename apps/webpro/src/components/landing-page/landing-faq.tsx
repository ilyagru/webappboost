import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from '@webappboost/ui'
import SectionHeading from '@webpro/components/section-heading'
import { useTranslations } from 'next-intl'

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
          description={t('description')}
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
                    {t(item.answerKey)}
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
