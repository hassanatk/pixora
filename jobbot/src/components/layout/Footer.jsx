import { Link } from "react-router-dom";
import { Briefcase } from "lucide-react";
import PageContainer from "./PageContainer";

const footerLinks = {
  Product: [
    { label: "Features", to: "/#features" },
    { label: "Pricing", to: "/#about" },
    { label: "Dashboard", to: "/login" },
  ],
  Company: [
    { label: "About", to: "/#about" },
    { label: "Contact", to: "/#about" },
    { label: "Privacy", to: "/#about" },
  ],
  Account: [
    { label: "Login", to: "/login" },
    { label: "Sign Up", to: "/signup" },
  ],
};

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <PageContainer className="py-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link to="/" className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-600 text-white">
                <Briefcase className="h-5 w-5" />
              </span>
              <span className="text-lg font-semibold text-slate-900">JobBot</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-500">
              Discover relevant jobs, assign them to your team, and track every
              application — all in one professional dashboard.
            </p>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
              <ul className="mt-4 space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-sm text-slate-500 transition-colors hover:text-slate-900"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-100 pt-8 sm:flex-row">
          <p className="text-sm text-slate-500">
            &copy; {new Date().getFullYear()} JobBot. All rights reserved.
          </p>
          <p className="text-sm text-slate-400">
            Built for teams who apply manually — never auto-submit.
          </p>
        </div>
      </PageContainer>
    </footer>
  );
}
