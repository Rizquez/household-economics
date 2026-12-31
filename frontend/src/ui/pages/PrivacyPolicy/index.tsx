import Button from "@/ui/components/Button";
import { paths } from "@/ui/routes/paths";
import { legalTextClasses } from "@/ui/styles/share";
import { faArrowRightToBracket } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useNavigate } from "react-router";

const PrivacyPolicy = () => {
  const navigate = useNavigate();

  return (
    <section className="card flex h-full min-h-0 min-w-0 flex-col overflow-hidden bg-surface p-10 sm:p-10 md:p-15 xl:p-20">
      <header className="flex items-start justify-between gap-3 border-b border-background pb-2">
        <div className="min-w-0 flex-1">
          <h1 className="wrap-break-word text-3xl font-semibold text-text-primary">
            {paths.privacypolicy.label}
          </h1>
          <p className="text-lg text-text-secondary pt-2">
            Last updated: December 31, 2026
          </p>
        </div>

        <Button
          onClick={() => navigate(paths.home.href)}
          variant="background"
          className="flex h-12 w-12 shrink-0 items-center justify-center transition-colors hover:text-primary"
        >
          <FontAwesomeIcon icon={faArrowRightToBracket} className="text-2xl" />
        </Button>
      </header>

      <div className="min-h-0 min-w-0 flex-1 overflow-x-hidden overflow-y-auto py-4 sm:py-6">
        <div className="flex w-full min-w-0 max-w-7xl flex-col gap-2 text-sm leading-6 text-text-primary">
          <h2 className="text-lg font-semibold">1. About this service</h2>

          <p>
            Household Economics is a free, non-commercial web application for
            personal and household financial organization. It allows approved
            adults to record and manage shared income, expenses, budgets,
            savings and investment allocations. It does not connect to bank
            accounts, hold funds, execute transactions or provide financial
            advice.
          </p>

          <h2 className="pt-6 text-lg font-semibold sm:pt-8">
            2. Data controller
          </h2>

          <p>
            Pedro Rizquez, Spain, is the controller of personal data processed
            for Household Economics:
          </p>

          <ul className="list-disc pl-5 sm:pl-6">
            <li>
              For privacy requests, contact:{" "}
              <span className={legalTextClasses.email}>
                privacy@pekafamily.com
              </span>
              .
            </li>
            <li>
              For general enquiries, contact:{" "}
              <span className={legalTextClasses.email}>
                contact@pekafamily.com
              </span>
              .
            </li>
            <li>
              For security concerns, contact:{" "}
              <span className={legalTextClasses.email}>
                security@pekafamily.com
              </span>
              .
            </li>
          </ul>

          <h2 className="pt-6 text-lg font-semibold sm:pt-8">
            3. Personal data and sources
          </h2>

          <p>
            Account data includes your name, email address, Clerk identifier,
            internal identifier, creation date, approval status, family
            membership and role, and the recorded date of legal document
            acceptance where available. Identity information is obtained through
            Clerk and Google when you authenticate. We do not collect your
            Google password directly.
          </p>

          <p>
            Family data includes the family name, identifier, currency,
            membership and invitation details. Invitation recipients&apos; email
            addresses are supplied by the inviting Owner, including where
            recipients have no account.
          </p>

          <p>
            Economic data is supplied manually by family members and includes
            income, expenses, dates, amounts, categories, itemized products,
            notes, budgets and savings and investment allocations. Calculations
            generate totals, balances, charts, alerts and internal adjustments.
          </p>

          <p>
            Technical data may include IP addresses, device and browser
            information, approximate location, request URLs, timestamps, HTTP
            status, authentication information and diagnostics. Error traces may
            incidentally include identifiers or personal or economic information
            associated with a failed operation.
          </p>

          <p>
            We process correspondence and information necessary to handle
            requests. Free-text entries may contain information about other
            people; avoid unnecessary third-party data, sensitive information
            and banking credentials.
          </p>

          <h2 className="pt-6 text-lg font-semibold sm:pt-8">
            4. Purposes and legal bases
          </h2>

          <p>
            Under Article 6(1)(b) GDPR, we process account and economic
            information to take requested steps before registration, provide
            authentication, administer accounts and families, deliver shared
            financial functionality, calculate summaries and provide necessary
            service communications and support.
          </p>

          <p>
            Under Article 6(1)(f), we process invitation recipients&apos;
            details to enable requested family invitations, technical
            information to protect the service and diagnose faults, and
            information necessary to establish or defend legal claims. These
            interests concern service functionality, security and protection of
            rights. You may object to processing based on legitimate interests.
          </p>

          <p>
            Under Article 6(1)(c), we process information necessary to comply
            with applicable legal obligations, including data protection
            requests.
          </p>

          <p>
            Where data concerns a person who is not a party to the service
            agreement, contractual necessity is not relied on as a basis for
            that person&apos;s data. Incidental third-party information requires
            a separate lawful justification, assessed according to its purpose
            and circumstances.
          </p>

          <p>
            Account identification and authentication information is required to
            request access; without it we cannot provide an account. Economic
            entries are voluntary, but the corresponding features require the
            information entered. We do not sell personal data or use it for
            advertising, commercial profiling, commercial analytics or AI
            training.
          </p>

          <h2 className="pt-6 text-lg font-semibold sm:pt-8">
            5. Family sharing and invitations
          </h2>

          <p>
            Approved members can see other members&apos; names, email addresses
            and roles and the shared family economic records, including
            historical records created before they joined. There is no private
            economic workspace within a family. Owners and Members can manage
            economic records within the available functionality; Owners can
            invite and remove members.
          </p>

          <p>
            An invitation may disclose the inviter&apos;s name, email address
            and family name to its recipient. If a recipient registers with the
            invited email address, is approved and has no existing family
            membership, a pending invitation may automatically associate the
            recipient with that family. Recipients can object or request erasure
            by contacting{" "}
            <span className={legalTextClasses.email}>
              privacy@pekafamily.com
            </span>
            .
          </p>

          <h2 className="pt-6 text-lg font-semibold sm:pt-8">
            6. Recipients and service providers
          </h2>

          <p>
            The backend and PostgreSQL database are administered directly by the
            controller. Administrative access is restricted to the controller
            and used only as necessary for maintenance, security, incident
            resolution, service administration and requests.
          </p>

          <p>
            Cloudflare provides DNS, network security, traffic handling, tunnel
            connectivity and email routing. Netlify hosts and distributes the
            frontend. Both may process technical access information.
          </p>

          <p>
            Clerk provides authentication and session management. Google
            provides identity services and consumer Gmail communications under
            its applicable privacy policies and terms.
          </p>

          <p>
            EmailJS delivers functional notifications, including access requests
            and invitations, and may receive names, email addresses,
            authentication identifiers and invitation information.
          </p>

          <p>
            EmailJS is configured not to retain private delivery data. According
            to the provider, email content, template parameters and IP addresses
            are not stored under this configuration. IP addresses are processed
            temporarily in memory for rate limiting, while basic delivery status
            and timestamps are retained.
          </p>

          <p>
            Email recipients and their mail providers also receive the
            corresponding messages. Data may be disclosed to competent
            authorities where legally required:
          </p>

          <ul className="list-disc pl-5 marker:text-primary sm:pl-6">
            <li>
              <a
                href="https://www.cloudflare.com/privacypolicy/"
                target="_blank"
                rel="noopener noreferrer"
                className={legalTextClasses.link}
              >
                <span className="min-w-0 wrap-break-word">
                  Cloudflare privacy information
                </span>
                <FontAwesomeIcon
                  icon={paths.privacypolicy.icon}
                  className="shrink-0"
                />
              </a>
            </li>
            <li>
              <a
                href="https://www.netlify.com/privacy/"
                target="_blank"
                rel="noopener noreferrer"
                className={legalTextClasses.link}
              >
                <span className="min-w-0 wrap-break-word">
                  Netlify privacy information
                </span>
                <FontAwesomeIcon
                  icon={paths.privacypolicy.icon}
                  className="shrink-0"
                />
              </a>
            </li>
            <li>
              <a
                href="https://clerk.com/legal/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className={legalTextClasses.link}
              >
                <span className="min-w-0 wrap-break-word">
                  Clerk privacy information
                </span>
                <FontAwesomeIcon
                  icon={paths.privacypolicy.icon}
                  className="shrink-0"
                />
              </a>
            </li>
            <li>
              <a
                href="https://policies.google.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className={legalTextClasses.link}
              >
                <span className="min-w-0 wrap-break-word">
                  Google privacy information
                </span>
                <FontAwesomeIcon
                  icon={paths.privacypolicy.icon}
                  className="shrink-0"
                />
              </a>
            </li>
            <li>
              <a
                href="https://www.emailjs.com/legal/privacy-policy/"
                target="_blank"
                rel="noopener noreferrer"
                className={legalTextClasses.link}
              >
                <span className="min-w-0 wrap-break-word">
                  EmailJS privacy information
                </span>
                <FontAwesomeIcon
                  icon={paths.privacypolicy.icon}
                  className="shrink-0"
                />
              </a>
            </li>
          </ul>

          <h2 className="pt-6 text-lg font-semibold sm:pt-8">
            7. International transfers
          </h2>

          <p>
            Providers may process information outside the European Economic
            Area, including in the United States. EmailJS is established in
            Singapore and declares processing infrastructure in the United
            States.
          </p>

          <p>
            Cloudflare, Google, Netlify and Clerk describe the EU-US Data
            Privacy Framework among their international data transfer
            mechanisms. Transfers covered by an applicable certification may
            rely on the corresponding European Commission adequacy decision.
          </p>

          <p>
            Where Chapter V GDPR applies and an adequacy decision does not cover
            the transfer, other applicable safeguards are required, such as the
            European Commission&apos;s Standard Contractual Clauses.
          </p>

          <p>
            EmailJS states that its Data Processing Agreement applies to
            individual developers and incorporates the EU Standard Contractual
            Clauses by reference. The applicable clauses, their scope and the
            effectiveness of the relevant transfer safeguards have not been
            fully verified.
          </p>

          <p>
            Contact{" "}
            <span className={legalTextClasses.email}>
              privacy@pekafamily.com
            </span>{" "}
            for information about the applicable safeguards and how to obtain a
            copy.
          </p>

          <h2 className="pt-6 text-lg font-semibold sm:pt-8">8. Retention</h2>

          <p>
            Pending access requests and pending invitations are retained for up
            to 15 days from registration or invitation creation respectively,
            with manual removal. Rejected requests are removed from Clerk and
            the application database following evaluation.
          </p>

          <p>
            Active accounts and family records are retained while needed to
            provide the service. Accounts or families inactive for 12 months may
            be removed following 30 days&apos; prior notice. General
            correspondence is retained for six months after resolution. Rights
            requests, security incidents and claims are retained as necessary to
            resolve them and meet applicable legal obligations or limitation
            periods.
          </p>

          <p>
            Technical records are retained according to operational necessity
            and applicable infrastructure settings. No dedicated application log
            retention schedule is currently established. External provider
            retention varies by service and processing activity. No backup
            system is currently implemented.
          </p>

          <p>
            Cloudflare documents retention periods of at least 31 days for
            certain HTTP analytics datasets and 31 days for certain security
            analytics and event datasets.
          </p>

          <p>
            Clerk provides a one-day retention period for application and email
            logs under its Hobby plan. This does not establish the retention
            period of authentication records or deleted user accounts.
          </p>

          <p>
            Clerk does not publish specific retention periods for deleted user
            data, backups, disaster recovery systems or Clerk Protect security
            signals. According to the provider, these processing activities are
            subject to its Data Processing Addendum, and its subprocessors are
            bound by equivalent data protection terms. The specific retention
            periods have not been confirmed.
          </p>

          <p>
            EmailJS provides a seven-day email history under its Free plan. This
            does not necessarily establish the retention period of all delivery
            metadata.
          </p>

          <p>
            Under the current EmailJS configuration, email content, template
            parameters and IP addresses are not retained by EmailJS. According
            to the provider, email content is also excluded from its backups.
            Basic delivery records are retained for a period that has not been
            confirmed. Email copies may remain stored by the sending and
            receiving email providers.
          </p>

          <h2 className="pt-6 text-lg font-semibold sm:pt-8">
            9. Account and family deletion
          </h2>

          <p>
            You may delete your authentication account using Clerk account
            management and contact{" "}
            <span className={legalTextClasses.email}>
              privacy@pekafamily.com
            </span>{" "}
            to request manual deletion of application data. You may also
            exercise your rights directly without first deleting your Clerk
            account. Authentication account deletion does not automatically
            remove application records.
          </p>

          <p>
            According to Clerk, deleting an authentication account removes the
            Google OAuth access and refresh tokens stored by Clerk but does not
            revoke the authorization granted through Google. You may separately
            revoke this authorization through your Google account settings:
          </p>

          <ul className="list-disc pl-5 marker:text-primary sm:pl-6">
            <li>
              <a
                href="https://myaccount.google.com/connections"
                target="_blank"
                rel="noopener noreferrer"
                className={legalTextClasses.link}
              >
                <span className="min-w-0 wrap-break-word">
                  Manage Google third-party connections
                </span>
                <FontAwesomeIcon
                  icon={paths.privacypolicy.icon}
                  className="shrink-0"
                />
              </a>
            </li>
          </ul>

          <p>
            Removing a member or deleting an individual account does not
            automatically delete shared economic records. Where records contain
            the requesting person&apos;s personal data, we assess erasure,
            anonymization or justified retention under applicable law. Owner
            permissions do not override statutory privacy rights.
          </p>

          <p>
            An Owner may request deletion of the family and its records. Other
            members&apos; accounts are retained but access is disabled. A
            transfer of the Owner role to an active member may be requested,
            subject to identity verification and the recipient&apos;s
            acceptance. If an Owner requests account deletion, the family&apos;s
            destination is resolved administratively without undue delay to
            statutory rights.
          </p>

          <h2 className="pt-6 text-lg font-semibold sm:pt-8">
            10. Cookies and browser storage
          </h2>

          <p>
            Clerk authentication and its security infrastructure use cookies and
            browser storage for sessions, authentication status and abuse
            prevention. Observed cookie names include:
          </p>

          <ul className="list-disc pl-5 sm:pl-6">
            <li>__client</li>
            <li>__client_uat and suffixed variants</li>
            <li>__session and suffixed variants</li>
            <li>__clerk_handshake</li>
            <li>clerk_active_context</li>
            <li>__cf_bm</li>
            <li>_cfuvid</li>
          </ul>

          <p>Some authentication cookies may be scoped to the parent domain.</p>

          <p>The observed Clerk local storage identifiers include:</p>

          <ul className="list-disc pl-5 sm:pl-6">
            <li>__clerk_environment</li>
            <li>
              __clerk_protect_pid and, in some sessions, __clerk_protect_st with
              a domain suffix
            </li>
          </ul>

          <p>
            Exact purposes and retention of certain identifiers remain under
            review.
          </p>

          <p>Cloudflare documents:</p>

          <ul className="list-disc pl-5 sm:pl-6">
            <li>
              __cf_bm as a bot-management cookie expiring after 30 minutes of
              inactivity
            </li>
            <li>_cfuvid may distinguish clients for rate limiting</li>
            <li>Session and persistent cookie lifetimes vary</li>
          </ul>

          <p>
            Application storage may remember selected theme and period
            preferences. These are used for interface functionality, not
            advertising. Clerk SDK telemetry is disabled. We do not
            intentionally deploy advertising or optional marketing analytics.
            Browser settings allow storage to be removed or blocked, although
            authentication and other features may stop working. Where consent is
            legally required, it must be obtained before the relevant non-exempt
            storage is used:
          </p>

          <ul className="list-disc pl-5 marker:text-primary sm:pl-6">
            <li>
              <a
                href="https://developers.cloudflare.com/fundamentals/reference/policies-compliances/cloudflare-cookies/"
                target="_blank"
                rel="noopener noreferrer"
                className={legalTextClasses.link}
              >
                <span className="min-w-0 wrap-break-word">
                  Cloudflare cookie documentation
                </span>
                <FontAwesomeIcon
                  icon={paths.privacypolicy.icon}
                  className="shrink-0"
                />
              </a>
            </li>
            <li>
              <a
                href="https://clerk.com/docs/guides/how-clerk-works/cookies"
                target="_blank"
                rel="noopener noreferrer"
                className={legalTextClasses.link}
              >
                <span className="min-w-0 wrap-break-word">
                  Clerk cookie documentation
                </span>
                <FontAwesomeIcon
                  icon={paths.privacypolicy.icon}
                  className="shrink-0"
                />
              </a>
            </li>
          </ul>

          <h2 className="pt-6 text-lg font-semibold sm:pt-8">
            11. Security and automated processing
          </h2>

          <p>
            Measures include HTTPS, authentication, manual access approval,
            server-side authorization, logical family separation and restricted
            administrative access. No absolute security or recovery guarantee is
            made. Report security issues to{" "}
            <span className={legalTextClasses.email}>
              security@pekafamily.com
            </span>
            .
          </p>

          <p>
            Automated calculations, alerts and internal balance adjustments
            support household organization. The service does not perform credit
            scoring or solely automated decisions producing legal or similarly
            significant effects under Article 22 GDPR. Access approval is
            manual.
          </p>

          <h2 className="pt-6 text-lg font-semibold sm:pt-8">
            12. Your rights
          </h2>

          <p>
            Subject to applicable conditions, you may request access,
            rectification, erasure, restriction, portability, or object to
            legitimate-interest processing. Where consent is relied upon, you
            may withdraw it without affecting prior lawful processing. Contact{" "}
            <span className={legalTextClasses.email}>
              privacy@pekafamily.com
            </span>
            . Identity verification may be required where reasonably necessary.
            Requests are generally free and answered within one month,
            extendable by two further months where legally permitted, with
            notice within the initial month.
          </p>

          <p>
            You may lodge a complaint with a competent supervisory authority,
            including the Spanish Data Protection Agency (AEPD):
          </p>

          <ul className="list-disc pl-5 marker:text-primary sm:pl-6">
            <li>
              <a
                href="https://www.aepd.es/"
                target="_blank"
                rel="noopener noreferrer"
                className={legalTextClasses.link}
              >
                <span className="min-w-0 wrap-break-word">
                  Spanish Data Protection Agency
                </span>
                <FontAwesomeIcon
                  icon={paths.privacypolicy.icon}
                  className="shrink-0"
                />
              </a>
            </li>
          </ul>

          <h2 className="pt-6 text-lg font-semibold sm:pt-8">
            13. Age and changes
          </h2>

          <p>
            The service is intended for adults aged 18 or older. Avoid
            unnecessary personal data about children. Contact us if a
            minor&apos;s information has been processed inappropriately.
          </p>

          <p>
            This policy may be updated to reflect changes in processing,
            providers or legal requirements. Material changes will be
            communicated as required by law. Acknowledging this policy does not
            constitute blanket consent to personal data processing.
          </p>
        </div>
      </div>
    </section>
  );
};

export default PrivacyPolicy;
