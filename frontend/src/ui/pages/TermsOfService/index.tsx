import Button from "@/ui/components/Button";
import { paths } from "@/ui/routes/paths";
import { legalTextClasses } from "@/ui/styles/share";
import { faArrowRightToBracket } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link, useNavigate } from "react-router";

const TermsOfService = () => {
  const navigate = useNavigate();

  return (
    <section className="card flex h-full min-h-0 min-w-0 flex-col overflow-hidden bg-surface p-10 sm:p-10 md:p-15 xl:p-20">
      <header className="flex items-start justify-between gap-3 border-b border-background pb-2">
        <div className="min-w-0 flex-1">
          <h1 className="wrap-break-word text-3xl font-semibold text-text-primary">
            {paths.termsofservice.label}
          </h1>
          <p className="text-lg text-text-secondary pt-2">
            Last updated: December 09, 2026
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
          <h2 className="text-lg font-semibold">1. Service and agreement</h2>

          <p>
            Household Economics is operated by Pedro Rizquez in Spain. Contact:
          </p>

          <ul className="list-disc pl-5 sm:pl-6">
            <li>
              <span className={legalTextClasses.email}>
                contact@pekafamily.com
              </span>{" "}
              for general matters
            </li>
            <li>
              <span className={legalTextClasses.email}>
                privacy@pekafamily.com
              </span>{" "}
              for privacy
            </li>
            <li>
              <span className={legalTextClasses.email}>
                security@pekafamily.com
              </span>{" "}
              for security concerns
            </li>
          </ul>

          <p>
            The service is free and intended exclusively for personal and
            household financial organization, not business or professional
            accounting. It is available to adults aged 18 or older without
            voluntary geographical restrictions, subject to applicable law.
          </p>

          <p>
            These Terms govern use of the hosted service. New user registration
            requires express acceptance of these Terms. Users must be given
            access to the Terms before accepting them. The Privacy Policy
            explains personal data processing and is not a blanket consent
            agreement:
          </p>

          <ul className="list-disc pl-5 marker:text-primary sm:pl-6">
            <li>
              <Link
                to={paths.privacypolicy.href}
                className={legalTextClasses.link}
              >
                <span className="min-w-0 wrap-break-word">
                  {paths.privacypolicy.label}
                </span>
                <FontAwesomeIcon
                  icon={paths.privacypolicy.icon}
                  className="shrink-0"
                />
              </Link>
            </li>
          </ul>

          <h2 className="pt-6 text-lg font-semibold sm:pt-8">
            2. Accounts and access
          </h2>

          <p>
            Authentication uses Clerk and Google. Accounts are personal,
            non-transferable and must not be shared. Users must protect access
            credentials and report suspected unauthorized access.
          </p>

          <p>
            Registration is subject to manual approval. The administrator may
            reject requests without providing an individual explanation except
            where required by law. Pending requests are retained for up to 15
            days. Approval does not guarantee permanent access.
          </p>

          <h2 className="pt-6 text-lg font-semibold sm:pt-8">
            3. Family administration
          </h2>

          <p>
            Each account may belong to one family at a time. The administrator
            may determine and change family capacity without a fixed contractual
            limit. Owners may invite and remove members. Members may request
            voluntary departure by contacting the administrator.
          </p>

          <p>
            Authorized members can view shared records, including historical
            entries, and manage economic information within the available
            permissions. There are no private economic records within a family.
            Owners should invite only people with whom they have a relationship
            that reasonably justifies an expected invitation. Pending
            invitations expire under the manual 15-day retention procedure. An
            approved recipient with a matching email and no family may be
            incorporated automatically.
          </p>

          <p>
            The administrator does not mediate personal or financial disputes
            between members, except as necessary for legal obligations, security
            incidents or data protection rights.
          </p>

          <h2 className="pt-6 text-lg font-semibold sm:pt-8">
            4. Account closure and family ownership
          </h2>

          <p>
            Users may delete their Clerk account and request manual deletion of
            application data at{" "}
            <span className={legalTextClasses.email}>
              privacy@pekafamily.com
            </span>
            . They may exercise privacy rights without first deleting the
            authentication account. Individual closure or removal does not
            automatically erase shared family records. Statutory privacy rights
            remain unaffected.
          </p>

          <p>
            An Owner may request complete deletion of the family without
            requiring approval from other members, subject to applicable law.
            Family records and membership associations are removed; member
            accounts remain but access is disabled. An Owner may request
            transfer to an active member, subject to verification and express
            acceptance by the recipient. Once completed, the previous Owner
            cannot unilaterally reverse the transfer.
          </p>

          <p>
            If an Owner requests account closure without arranging family
            deletion or transfer, the administrator will resolve the
            family&apos;s destination without preventing or unduly delaying
            statutory data protection rights.
          </p>

          <h2 className="pt-6 text-lg font-semibold sm:pt-8">
            5. Acceptable use
          </h2>

          <p>
            Users must not use the service for unlawful activities, attempt
            unauthorized access to other families, impersonate others, enter
            unjustified third-party personal data, enter banking credentials or
            payment card details, unnecessarily enter special categories of
            personal data, interfere with security or operation, use
            unauthorized bots or bulk extraction, or send abusive or repeated
            unsolicited invitations.
          </p>

          <p>
            Access may be suspended or revoked for breaches of these Terms,
            abuse, security risks or legal requirements, subject to applicable
            law.
          </p>

          <h2 className="pt-6 text-lg font-semibold sm:pt-8">
            6. Financial information and limitations
          </h2>

          <p>
            Users are responsible for the accuracy of their entries and should
            verify calculations before relying on them for financial decisions.
            The service does not verify bank balances, connect to financial
            institutions, execute payments or investments, or provide
            personalized financial advice.
          </p>

          <p>
            Automatic calculations may include monthly carryovers and
            adjustments to savings or investment allocations. Changing the
            family currency changes the display denomination, not the underlying
            amounts through exchange-rate conversion. These features are
            organizational tools, not actual financial transactions.
          </p>

          <h2 className="pt-6 text-lg font-semibold sm:pt-8">
            7. Availability, changes and data loss
          </h2>

          <p>
            The service is provided without a commitment to continuous
            availability, a service-level agreement, guaranteed response times
            or guaranteed support. Features may be added, changed or removed,
            with appropriate notice of material changes.
          </p>

          <p>
            There is currently no backup system. Users should not rely on the
            service as the sole repository of important financial information.
            This does not exclude applicable legal security obligations.
          </p>

          <p>
            Accounts or families inactive for 12 months may be removed after 30
            days&apos; prior notice. If the service is discontinued, the
            administrator will seek to provide at least 30 days&apos; notice
            where reasonably possible and facilitate the exercise of users&apos;
            rights.
          </p>

          <h2 className="pt-6 text-lg font-semibold sm:pt-8">
            8. Open-source software
          </h2>

          <p>
            The Household Economics source code is publicly available under the
            GNU General Public License version 3.0. These Terms govern use of
            the hosted service and do not restrict rights granted by that
            software license. Third-party components remain subject to their
            respective licenses:
          </p>

          <ul className="list-disc pl-5 marker:text-primary sm:pl-6">
            <li>
              <a
                href="https://www.gnu.org/licenses/gpl-3.0.html"
                target="_blank"
                rel="noopener noreferrer"
                className={legalTextClasses.link}
              >
                <span className="min-w-0 wrap-break-word">
                  GNU General Public License v3.0
                </span>
                <FontAwesomeIcon
                  icon={paths.privacypolicy.icon}
                  className="shrink-0"
                />
              </a>
            </li>
          </ul>

          <h2 className="pt-6 text-lg font-semibold sm:pt-8">9. Liability</h2>

          <p>
            To the extent permitted by applicable law, the administrator does
            not guarantee that the service will be uninterrupted, error-free or
            suitable for a particular financial decision. Users should
            independently verify important information. Nothing in these Terms
            excludes or limits liability or rights that cannot lawfully be
            excluded or limited, including applicable data protection
            obligations.
          </p>

          <h2 className="pt-6 text-lg font-semibold sm:pt-8">
            10. Communications and governing law
          </h2>

          <p>
            Communications are limited to functional, administrative, legal and
            security matters. Material changes to these Terms will be
            communicated appropriately; renewed acceptance will be sought where
            required.
          </p>

          <p>
            Spanish law governs these Terms, without depriving users of
            mandatory protections applicable to them. Users may contact{" "}
            <span className={legalTextClasses.email}>
              contact@pekafamily.com
            </span>{" "}
            to seek an amicable resolution, without restricting their right to
            approach competent authorities or courts. Applicable mandatory
            jurisdiction rules remain unaffected.
          </p>
        </div>
      </div>
    </section>
  );
};

export default TermsOfService;
