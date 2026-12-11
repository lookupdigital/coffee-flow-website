import Link from "next/link";
import type { ReactNode } from "react";
import { Footer, Header } from "@/components/ui";

// English translations of the Hebrew legal pages (src/app/(site)/privacy and /accessibility).
// The Hebrew text is the binding version; each page links back to it.

function BindingNote({ href }: { href: string }) {
  return (
    <p className="text">
      This is a translation for convenience. In case of any discrepancy, the{" "}
      <Link href={href} lang="he" hrefLang="he">
        Hebrew version
      </Link>{" "}
      prevails.
    </p>
  );
}

const enMenuOptions = [
  "Keyboard navigation – the site can be operated with the keyboard.",
  "Screen reader adjustment – for assistive technologies such as NVDA and JAWS.",
  "Stop flashing – stops moving elements and blocks flashing.",
  "Optical character recognition.",
  "Five font sizes.",
  "Voice commands.",
  "Contrast adjustment – colour contrast on a dark background.",
  "Contrast adjustment – colour contrast on a light background.",
  "Changing the site's colours – background, headings and content.",
  "Colour-blindness adjustment.",
  "A readable font.",
  "A larger cursor in black or white.",
  "Zoom to about 200%.",
  "Highlighted links.",
  "Highlighted headings.",
  "Alternative text for images.",
  "A magnifier that shows the text under the cursor in a tooltip.",
  "A clear, readable view of the page content in a new window.",
  "An on-screen keyboard for typing with the mouse.",
];

const enAdjustments = [
  'A "Skip to main content" link at the start of every page.',
  "Semantic structure: headings in hierarchical order and marked page regions (header, navigation, main content, footer).",
  "Full keyboard operation with a clearly visible focus indicator.",
  "Text alternatives for meaningful images; decorative images are hidden from assistive technologies.",
  "Forms with a label for every field, marked required fields and error messages announced to screen readers.",
  'A control to stop the moving logo strips, and no motion at all for visitors who chose "reduce motion" on their device.',
  "The page language (Hebrew / English) is declared for screen readers.",
  "A text version of the digital catalogue.",
];

const enThirdParty: [string, string][] = [
  ["Facebook accessibility", "https://www.facebook.com/help/273947702950567"],
  ["YouTube accessibility", "https://support.google.com/youtube/answer/189278"],
  ["Instagram accessibility", "https://help.instagram.com/1178723545597542"],
  ["X (Twitter) accessibility", "https://help.twitter.com/en/using-twitter/picture-descriptions"],
  ["LinkedIn accessibility", "https://www.linkedin.com/accessibility"],
];

const NAGICH_TERMS = "https://www.nagich.co.il/html5/?_id=11827&did=5276&G=11827";
const NAGICH_PRIVACY = "https://www.nagich.co.il/html5/sbs.py?_id=11878&did=5276&G=";

function ExternalEn({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

export function AccessibilityEn() {
  return (
    <>
      <Header />
      <main id="main-content" className="plain-page legal">
        <h1 className="h2">Accessibility statement</h1>

        <h2>Introduction</h2>
        <p>
          The internet is today the largest repository of freely available information for all users, and for users
          with disabilities in particular. We therefore attach great importance to giving people with disabilities
          equal access to the information on this site and a better browsing experience.
        </p>
        <p>
          We aim to make our digital services accessible to people with disabilities, and have invested
          considerable resources to make the site as easy as possible for them to use, in the belief that everyone
          is entitled to live with equality, dignity, comfort and independence.
        </p>
        <p>
          This site was made accessible by the{" "}
          <ExternalEn href="https://www.nagich.co.il/">web accessibility</ExternalEn> company &quot;Nagich
          BeClick&quot; (נגיש בקליק).
        </p>
        <p>
          The website complies, as far as possible, with the Equal Rights for Persons with Disabilities Regulations
          (Service Accessibility Adjustments), 2013. The accessibility adjustments follow the recommendations of
          Israeli Standard IS 5568 for web content accessibility at level AA and the international WCAG 2.0
          guidelines.
        </p>
        <p>
          The site provides a semantic structure for assistive technologies and supports standard keyboard
          operation. For the best experience with a screen reader, we recommend the latest version of NVDA.
          Responsibility for using the site, including its content, lies with the site owner and/or anyone on its
          behalf, subject to the software&apos;s <ExternalEn href={NAGICH_TERMS}>terms of use</ExternalEn> and
          the company&apos;s <Link href="/en/privacy">privacy policy</Link>.
        </p>

        <h2>How does the accessibility on this site work?</h2>
        <p>
          The site runs Nagich BeClick&apos;s accessibility software, operated from a dedicated accessibility
          server. The software helps the site follow the Web Content Accessibility Guidelines (WCAG) 2.1 at level
          AA. It is subject to the manufacturer&apos;s <ExternalEn href={NAGICH_TERMS}>terms of use</ExternalEn>{" "}
          and <ExternalEn href={NAGICH_PRIVACY}>privacy policy</ExternalEn>, and to the site owner&apos;s{" "}
          <Link href="/en/privacy">privacy policy</Link>.
        </p>
        <p>
          The site has an accessibility menu. Clicking the accessibility button opens the menu with the
          accessibility options. After choosing an option, please wait for the page to update.
        </p>
        <p>The software works in the popular browsers: Chrome, Firefox, Explorer 10+, Safari, Opera.</p>

        <h2>Accessibility options in the menu</h2>
        <ul>
          {enMenuOptions.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <h2>Further adjustments made on the site</h2>
        <ul>
          {enAdjustments.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <h2>Third-party components and sites</h2>
        <p>
          Where the site uses third-party components or websites that are not under our control, such as Facebook,
          Instagram, YouTube, Twitter, external chats and others, people with disabilities may face difficulties
          that we cannot fix.
        </p>
        <p>Some examples of third-party accessibility policies:</p>
        <ul>
          {enThirdParty.map(([label, href]) => (
            <li key={href}>
              <ExternalEn href={href}>{label}</ExternalEn>
            </li>
          ))}
        </ul>

        <h2>Contacting the accessibility coordinator</h2>
        <p>
          If you encounter an accessibility difficulty while browsing the site, the company&apos;s accessibility
          team is available through several channels. We would be glad to hear your feedback.
        </p>
        <ul>
          <li>
            Phone: <a href="tel:039766422">03-9766422</a>
          </li>
          <li>
            Email: <a href="mailto:Coffeeflow.sales@diplomat-global.com">Coffeeflow.sales@diplomat-global.com</a>
          </li>
        </ul>

        <h2>Physical accessibility arrangements</h2>
        <p>Coffee Flow&apos;s offices do not receive members of the public.</p>
        <p>
          Coffee Flow&apos;s service is provided at the customer&apos;s premises. For accessibility arrangements for
          meetings, demonstrations or installations, please contact us using the details above.
        </p>

        <h2>Clarification</h2>
        <p>
          Despite our efforts to make every page of the site accessible, some pages may not yet be accessible, or a
          suitable technological solution may not yet have been found.
        </p>
        <p>
          We continue working to improve the site&apos;s accessibility as far as possible, out of a belief in and
          moral commitment to making the site usable by everyone, including people with disabilities.
        </p>
        <ul>
          <li>
            The digital catalogue pages are shown as images. The catalogue content is also available as text on the
            catalogue page. The downloadable PDF is not accessible to screen readers; contact us to receive the
            information in an accessible format.
          </li>
        </ul>

        <p>Last updated: 11/12/2026</p>
        <BindingNote href="/accessibility" />
      </main>
      <Footer locale="en" />
    </>
  );
}

export function PrivacyEn() {
  return (
    <>
      <Header />
      <main id="main-content" className="plain-page legal">
        <h1 className="h2">Cookie policy</h1>
        <ol>
          <li>
            Diplomat Distributors (1968) Ltd. (the &quot;<strong>Company</strong>&quot;) uses cookies and other
            technologies such as pixels (together, the &quot;<strong>Cookies</strong>&quot;) to collect
            non-identifying information about users of the site. Without derogating from the above, if a user
            chooses to provide identifying information on the site, that information will be linked to the
            non-identifying information collected on the site.
          </li>
          <li>
            Cookies are small text files that allow information to be collected through users&apos; computers or
            web browsers, including, among other things: the pages a user visited on the site, actions taken on the
            site, the time spent on the site, content viewed, approximate geographic location, age range, the type
            of device used to access the site, interests, the user&apos;s IP address (i.e. the address of the
            user&apos;s computer on the internet), number of visits, number of clicks, screen resolution, operating
            system and version, browser type and version, language preference, domain names and more.
          </li>
          <li>
            The Company will use the information collected through Cookies for one or more of the following
            purposes: to manage and operate the site; to make the site easier to use; to show the user content and
            advertising on and off the site (for example across the internet, on Facebook, Google and elsewhere)
            that may interest them and/or suit their preferences; to analyse, research and audit the site; to
            monitor activity patterns on the site; and to compile statistics, including the number of users of the
            site.
          </li>
          <li>
            The Company uses Cookies of advertising systems such as Google and Facebook, which monitor users&apos;
            use of the site. Use of the information collected through Google&apos;s and Facebook&apos;s Cookies is
            subject to those companies&apos; terms of use and privacy policies. You can learn about the information
            collected through these Cookies, how those companies use it, how to disable the Cookies and more in
            Google&apos;s privacy policy{" "}
            <a href="https://policies.google.com/privacy?hl=en" target="_blank" rel="noopener noreferrer">
              https://policies.google.com/privacy?hl=en
            </a>{" "}
            and Facebook&apos;s privacy policy{" "}
            <a href="https://www.facebook.com/privacy/explanation" target="_blank" rel="noopener noreferrer">
              https://www.facebook.com/privacy/explanation
            </a>
            .
          </li>
          <li>
            Without derogating from the above and from the provisions of the privacy policy, the Company may pass
            non-identifying information to third-party advertising systems such as Google and Facebook in order to
            show the user content and advertising that may interest them and/or suit their preferences.
          </li>
          <li>
            The Company uses third-party analytics, statistical analysis and research services such as Google
            Analytics. Use of Google Analytics is subject to Google Analytics&apos; terms of use and privacy policy.
            You can learn about the information collected through these services in the Google Analytics privacy
            policy:{" "}
            <a href="https://policies.google.com/privacy?hl=en" target="_blank" rel="noopener noreferrer">
              https://policies.google.com/privacy?hl=en
            </a>
            .
          </li>
          <li>
            A user who does not want Cookies to be collected on their computer can prevent this by changing their
            browser settings. To do so, consult the browser&apos;s help file. Disabling Cookies may make some of the
            site&apos;s services unavailable or reduce their quality. Notwithstanding the above, Cookies that are
            essential to operating and managing the site cannot be disabled.
          </li>
          <li>
            The terms and provisions of this policy, and any change or amendment to them, are governed by the laws
            of the State of Israel, without regard to its conflict-of-law rules.
          </li>
          <li>
            The courts of Tel Aviv – Jaffa have exclusive jurisdiction over any dispute and/or claim arising in
            connection with this policy.
          </li>
          <li>
            The Company may change this policy from time to time at its sole discretion, without notice. The latest
            Cookie policy published on the site will bind the user. Continued use of the site after the Cookie
            policy is updated constitutes the user&apos;s consent to the updated policy, including its changes.
          </li>
        </ol>
        <p className="text">Last updated: 22 October 2020</p>
        <BindingNote href="/privacy" />
      </main>
      <Footer locale="en" />
    </>
  );
}
