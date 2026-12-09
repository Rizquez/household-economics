import { Link } from "react-router";
import { paths } from "@/ui/routes/paths";
import useAppLayoutVisibility from "@/ui/hooks/useAppLayoutVisibility";

const Footer = () => {
  const year = new Date().getFullYear();
  const { isVisible } = useAppLayoutVisibility();
  if (!isVisible) return null;

  return (
    <footer className="flex flex-col gap-2 pr-5 pl-5 pb-5 md:flex-row md:justify-between md:gap-0">
      <div className="flex flex-col gap-1">
        <p className="text-sm text-text-primary">
          © {year} Household Economics
        </p>
      </div>
      <div className="flex flex-col items-start gap-2 md:flex-row md:items-center md:gap-6">
        <Link
          to={paths.privacypolicy.href}
          className="text-sm text-text-primary transition-colors hover:text-primary"
        >
          {paths.privacypolicy.label}
        </Link>

        <Link
          to={paths.termsofservice.href}
          className="text-sm text-text-primary transition-colors hover:text-primary"
        >
          {paths.termsofservice.label}
        </Link>
      </div>
    </footer>
  );
};

export default Footer;
