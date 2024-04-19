import { H1, H2, P, Ul } from '@webappboost/ui'
import config from '@product/config'
import { Metadata } from 'next'
import { setRequestLocale } from '@product/lib/intl'

export const metadata: Metadata = {
  title: 'License Agreement',
  description:
    'By purchasing our products, you are agreeing to be bound by this Webappboost License Agreement.',
  alternates: {
    canonical: new URL('/license', config.siteUrl)
  }
}

type LicensePageProps = {
  params: { locale: string }
}

export default function LicensePage({ params: { locale } }: LicensePageProps) {
  setRequestLocale(locale)

  return (
    <div className="bg-background px-safe pb-6 sm:pb-8 lg:pb-12">
      <div className="mx-auto max-w-screen-lg px-4 md:px-8">
        <section className="">
          <H1 className="text-foreground mb-4 text-3xl md:mb-6 lg:text-5xl">
            License Agreement
          </H1>

          <P className="text-muted-foreground mb-8 md:text-lg">
            By purchasing our products, you are agreeing to be bound by this
            Webappboost License Agreement.
          </P>

          <div>
            <P>Copyright (C) 2023-2024 Ilya Gruzhevski Technologies</P>
            <P>
              This license is a legal agreement between you (either an
              individual or a single entity, also referred to as
              &quot;LICENSEE&quot;, &quot;YOU&quot;) and Ilya Gruzhevski
              Technologies (&quot;ILYAGRU&quot;) for the use of Webappboost (the
              &quot;SOFTWARE&quot;).
            </P>
            <P>
              By purchasing, installing, or using the SOFTWARE, you agree to be
              bound by the terms and conditions of this License Agreement.
              ILYAGRU reserves the right to alter this agreement at any time,
              for any reason, without notice.
            </P>
            <H2 className="mt-10">Permitted Use</H2>
            <P>
              You are granted a license to use the SOFTWARE as the basis of
              unlimited commercial or non-commercial applications and up to 20
              developers, so long as that application is owned and operated by
              you, the LICENSEE, or is owned and operated by clients of
              LICENSEE.
            </P>
            <H2 className="mt-10">Restrictions</H2>
            <P>
              Unless you have been granted prior, written consent from ILYAGRU,
              you may not:
            </P>
            <Ul>
              <li>
                At no time may the SOFTWARE be used for development purposes by
                other individuals than the licensed developer(s).
              </li>
              <li>
                The SOFTWARE may not be distributed for use with solutions or
                packaged products other than those developed by you.
              </li>
              <li>
                The SOFTWARE may not be distributed as part of products that
                have the same or substantially the same primary functionality.
              </li>
              <li>
                You are not allowed to resell, transfer, rent, lease, or
                sublicense the SOFTWARE and your associated rights.
              </li>
              <li>
                Under no circumstances shall you grant further redistribution
                rights to the end-users of your solution.
              </li>
              <li>
                You are not allowed to use, copy, modify, or merge copies of the
                SOFTWARE and any accompanying documents except as permitted in
                this LICENSE.
              </li>
            </Ul>
            <H2 className="mt-10">Redistribution Rights</H2>
            <P>You may distribute the SOFTWARE provided that:</P>
            <P>
              You reasonably ensure that the SOFTWARE is not distributed in any
              form that allows it to be reused by any application other than
              your solution. You need to duly inform your customers that they
              are not allowed to use the SOFTWARE independently from your
              solution, and that to redistribute the SOFTWARE in any form they
              must obtain an appropriate license from ILYAGRU.
            </P>
            <P>
              You may not redistribute the SOFTWARE to anyone and via any means
              other than to your customers as a part of a purchased, integrated
              solution, that includes functionality above and beyond that
              provided solely by the SOFTWARE.
            </P>
            <H2 className="mt-10">Technical Support</H2>
            <P>
              Technical support is limited to bug reports and feature requests.
              No support will be provided to diagnose or advise
              application-level code issues. If you require more specialised
              support or consultancy, contact us at ilya@webappboost.com.
            </P>
            <H2 className="mt-10">Refunds</H2>
            <P>
              ILYAGRU offers limited refunds on software within 7 days of
              purchase. Contact ilya@webappboost.com for assistance.
            </P>
            <H2 className="mt-10">Indemnity</H2>
            <P>
              You agree to indemnify and hold harmless ILYAGRU and its resellers
              for any third-party claims, actions or suits, as well as any
              related expenses, liabilities, damages, settlements or fees
              arising from your use or misuse of the Software, or a violation of
              any terms of this license.
            </P>
            <H2 className="mt-10">Miscellaneous</H2>
            <P>
              This license is governed by the laws of Poland. If any provision
              of this license is to be held unenforceable, such holding will not
              affect the validity of the other provisions hereof. Failure of a
              party to enforce any provision of this license shall not
              constitute or be construed as a waiver of such provision or of the
              right to enforce such provision. This license represents the
              entire understanding between the parties with respect to its
              subject matter.
            </P>
            <H2 className="mt-10">Disclaimer Of Warranty</H2>
            <P>
              THE SOFTWARE IS PROVIDED “AS IS”, WITHOUT WARRANTY OF ANY KIND,
              EXPRESSED OR IMPLIED, INCLUDING, BUT NOT LIMITED TO, WARRANTIES OF
              QUALITY, PERFORMANCE, NON-INFRINGEMENT, MERCHANTABILITY, OR
              FITNESS FOR A PARTICULAR PURPOSE. FURTHER, LARAVEL LLC DOES NOT
              WARRANT THAT THE SOFTWARE OR ANY RELATED SERVICE WILL ALWAYS BE
              AVAILABLE. Limitations Of Liability
            </P>
            <P>
              YOU ASSUME ALL RISK ASSOCIATED WITH THE INSTALLATION AND USE OF
              THE SOFTWARE. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS
              OF THE SOFTWARE BE LIABLE FOR CLAIMS, DAMAGES OR OTHER LIABILITY
              ARISING FROM, OUT OF, OR IN CONNECTION WITH THE SOFTWARE. LICENSE
              HOLDERS ARE SOLELY RESPONSIBLE FOR DETERMINING THE APPROPRIATENESS
              OF USE AND ASSUME ALL RISKS ASSOCIATED WITH ITS USE, INCLUDING BUT
              NOT LIMITED TO THE RISKS OF PROGRAM ERRORS, DAMAGE TO EQUIPMENT,
              LOSS OF DATA OR SOFTWARE PROGRAMS, OR UNAVAILABILITY OR
              INTERRUPTION OF OPERATIONS.
            </P>
            <P>This Privacy Policy was last updated on 22 December 2023.</P>
          </div>
        </section>
      </div>
    </div>
  )
}
