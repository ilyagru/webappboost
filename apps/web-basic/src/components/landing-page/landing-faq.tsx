import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from '@webappboost/ui'
import SectionHeading from '@web-basic/components/section-heading'

const FAQ_ITEMS = [
  {
    question: 'What do I get exactly?',
    answer:
      'This is a section of some simple filler text, also known as placeholder text. It shares some characteristics of a real written text.'
  },
  {
    question: 'What is a task?',
    answer: `This is a section of some simple filler text, also known as placeholder text. It shares some characteristics of a real written text.`
  },
  {
    question: 'What versions of libraries do you use?',
    answer:
      'This is a section of some simple filler text, also known as placeholder text. It shares some characteristics of a real written text.'
  },
  {
    question: 'Which payment methods are available?',
    answer:
      'This is a section of some simple filler text, also known as placeholder text. It shares some characteristics of a real written text.'
  },
  {
    question: 'Can I request to refund me?',
    answer: ` This is a section of some simple filler text, also known as placeholder text. It shares some characteristics of a real written text.`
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
              Questions? Feel free to reach out to me via Twitter or Email for
              more details
            </>
          }
        />

        <div className="mx-auto flex max-w-screen-sm flex-col border-t">
          <Accordion type="single" collapsible>
            {FAQ_ITEMS.map((item, index) => (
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
