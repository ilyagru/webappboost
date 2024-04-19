import { H1, H2, P, Ul } from '@webappboost/ui'
import config from '@product/config'
import { Metadata } from 'next'
import { setRequestLocale } from '@product/lib/intl'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'This policy (&rsquo;Privacy Policy&rsquo;) outlines the way we collect, use and disclose &rsquo;personal information&rsquo;. Please read our Privacy Policy below carefully.',
  alternates: {
    canonical: new URL('/privacy-plicy', config.siteUrl)
  }
}

type PrivacyPolicyPageProps = {
  params: { locale: string }
}

export default function PrivacyPolicyPage({
  params: { locale }
}: PrivacyPolicyPageProps) {
  setRequestLocale(locale)

  return (
    <section className="bg-background px-safe pb-6 sm:pb-8 lg:pb-12">
      <div className="mx-auto max-w-screen-lg px-4 md:px-8">
        <article>
          <H1 className="text-foreground mb-4 text-3xl md:mb-6 lg:text-5xl">
            Privacy Policy
          </H1>

          <P className="text-muted-foreground mb-8 md:text-lg">
            This policy (&rsquo;Privacy Policy&rsquo;) outlines the way we
            collect, use and disclose &rsquo;personal information&rsquo;. Please
            read our Privacy Policy below carefully.
          </P>

          <div>
            <P>
              This website or site is operated by Ilya Gruzhevski Technologies
              (&rsquo;{config.appName}&rsquo;). Throughout the site, the terms
              &rsquo;we&rsquo;, &rsquo;us&rsquo;, &rsquo;I&rsquo;,
              &rsquo;me&rsquo;, &rsquo;mine&rsquo; and &rsquo;our&rsquo; refer
              to {config.appName}. At {config.appName}, we are committed to
              ensuring the privacy and protection of the &rsquo;personal
              information&rsquo; of all users of the site, including, without
              limitation, users who are browsers, vendors, customers, merchants
              and/or contributors of content. This policy (&rsquo;Privacy
              Policy&rsquo;) outlines the way we collect, use and disclose
              &rsquo;personal information&rsquo;. Please read our Privacy Policy
              below carefully.
            </P>
            <H2 className="mt-10">What is Personal Information?</H2>
            <P>
              When used in this Privacy Policy, the term &rsquo;personal
              information&rsquo; has the following meaning, personal information
              (&rsquo;Personal Information&rsquo;) is information that can be
              used to personally identify you. This may include your name,
              address, company name, telephone number and email address.
            </P>
            <H2 className="mt-10">What Personal Information do we collect?</H2>
            <P>We may collect the following types of Personal Information:</P>
            <Ul data-rte-list="default">
              <li>
                <p>email address;</p>
              </li>
            </Ul>
            <H2 className="mt-10">How do we collect Personal Information?</H2>
            <P>
              We may collect your Personal Information in several ways,
              including:
            </P>
            <Ul data-rte-list="default">
              <li>
                <p>
                  directly from you when you subscribe to the newsletter through
                  our site or other channels, including, but not limited to,
                  Google, Twitter and LinkedIn;
                </p>
              </li>
              <li>
                <p>when you email us;</p>
              </li>
              <li>
                <p>when you complete a contact form;</p>
              </li>
              <li>
                <p>when you provide feedback;</p>
              </li>
              <li>
                <p>
                  when you follow or tag us on LinkedIn, Twitter or Google; and
                </p>
              </li>
              <li>
                <p>from publicly available sources of information.</p>
              </li>
            </Ul>
            <H2 className="mt-10">How do we use Personal Information?</H2>
            <P>
              The Personal Information we collect may be used for the following
              purposes:
            </P>
            <Ul data-rte-list="default">
              <li>
                <p>to provide you with the products/services you purchase;</p>
              </li>
              <li>
                <p>to have communication with you;</p>
              </li>
              <li>
                <p>
                  for marketing purposes, but only where we have express or
                  implied consent or are otherwise permitted by law to do so;
                  and
                </p>
              </li>
              <li>
                <p>
                  to comply with, or act in accordance with, any law, rule or
                  regulation.
                </p>
              </li>
            </Ul>
            <P>
              We will use all reasonable means to protect the confidentiality of
              your Personal Information while in our possession or control. We
              will not knowingly share any of your Personal Information with any
              third party other than our service providers who assist us in
              providing the products and/or services we are providing to you. To
              the extent that we share your Personal Information with a service
              provider, we would only do so if that party has agreed to comply
              with our privacy standards as described in this Privacy Policy.
              Some of our service providers may be overseas. Please contact us
              if you require specific details.
            </P>
            <H2 className="mt-10">Storage &amp; security of information</H2>
            <P>
              Personal Information provided to {config.siteUrl} and our other
              channels, including, but not limited to, Google, Twitter and
              LinkedIn, will be stored in our database. This information will be
              stored securely in our Google services. You may change your
              details at any time by advising us in writing by email. All
              information we receive from our users is protected by a secure
              server. Furthermore, all user data collected is secured against
              unauthorised use or access. Credit card information is not stored
              by us.
            </P>
            <P>
              Any non-Personal Information, communications and material you send
              to our site or to us by email, or which we obtain from third
              parties without promises of confidentiality, may be kept, used and
              disclosed by us on a non-confidential basis.&nbsp;
            </P>
            <H2 className="mt-10">Cookies</H2>
            <P>
              Cookies are small pieces of information that your browser stores
              on your computer hard drive. We may use anonymised cookies to
              provide us with information about your usage of the site,
              recognise your device when you return to the site (e.g. to store
              preferences), as well as to assist us to improve and develop the
              products and services we offer. Cookies do not access information
              stored on your computer or any Personal Information.
            </P>
            <P>
              Our site uses anonymised cookies to analyse website traffic and
              help us provide a better website visitor experience. In addition,
              cookies may be used to serve relevant ads to our visitors through
              third party services such as Google Ads. These ads may appear on
              our site or other websites you visit. For more details regarding
              Google-related products, please refer to{' '}
              <a
                href="https://policies.google.com/privacy"
                className="text-primary font-medium underline underline-offset-4"
              >
                Google Privacy Policy
              </a>
              .
            </P>
            <P>
              If you do not wish to receive cookies, you may set your browser so
              that your computer does not accept them or you may deny them by
              clicking in the cookie banner. If you disable cookies on your web
              browser, you may not be able to fully experience all features on
              the site. We may also log IP addresses to analyse trends,
              administer the site, track users&rsquo; movements and gather broad
              demographic information.
            </P>
            <br />
            <br />
            <H2 className="mt-10">Disclosure of information</H2>
            <P>
              We may from time to time need to disclose certain information,
              which may include your Personal Information, to comply with a
              legal requirement, such as a law, regulation, court order,
              subpoena, warrant, in the course of a legal proceeding or in
              response to a law enforcement agency request. We may also use your
              Personal Information to protect the rights, property or safety of{' '}
              {config.siteUrl}, our users or third parties.
            </P>
            <P>
              If there is a change of control in one of our businesses (whether
              by merger, sale, transfer of assets or otherwise), user
              information, which may include your Personal Information, could be
              disclosed to a potential purchaser under a confidentiality
              agreement. We would only disclose your Personal Information in
              good faith and where required by any of the above circumstances.
            </P>
            <H2 className="mt-10">Third parties</H2>
            <P>
              We do not, and will not, sell or deal in your Personal
              Information. We will never disclose your Personal Information to
              third parties except the necessary information required by
              providers of products or services you have purchased or to protect
              the rights, property or safety of {config.siteUrl}, our users or
              third parties or if required by law.
            </P>
            <P>
              We may, in a general sense, anonymously, use, without any
              reference to your name, your Personal Information to create
              marketing statistics, identify user demands and assist in meeting
              customer needs generally. In addition, we may use the information
              that you provide to improve our site, products and services, but
              not for any other use.
            </P>
            <H2 className="mt-10">Links</H2>
            <P>
              Certain content, products and services available via our site may
              include materials from third parties. Third party links on this
              site may direct you to third party websites that are not
              affiliated with us. We are not responsible for examining or
              evaluating the content or accuracy of, and we do not warrant and
              will not have any liability or responsibility for, any third party
              materials or websites or other materials, products or services of
              third parties. Please review carefully the third party&rsquo;s
              policies and practices and make sure you understand them before
              you engage in any transaction. We encourage you to be aware, when
              you leave our site, to read the privacy statements of each and
              every website that collects personally identifiable information.
              This Privacy Policy applies solely to information collected by{' '}
              {config.siteUrl} and our other channels, including, but not
              limited to, Google, Twitter and LinkedIn.
            </P>
            <H2 className="mt-10">Changes in Privacy Policy</H2>
            <P>
              As we plan to ensure our Privacy Policy remains current, this
              Privacy Policy is subject to change. We may modify this Privacy
              Policy at any time, at our sole discretion, and all modifications
              will be effective immediately upon our posting of the
              modifications on this site. Please return periodically to review
              this Privacy Policy.
            </P>
            <P>This Privacy Policy was last updated on 22 December 2023.</P>
            <H2 className="mt-10">Contact</H2>
            <P>
              Please send any requests to access, update and delete your
              Personal Information as well as any questions or concerns about
              this Privacy Policy or the use of your Personal Information to us
              at <strong>{config.supportEmail}</strong>, and we will respond as
              quickly as possible.
            </P>
          </div>
        </article>
      </div>
    </section>
  )
}
