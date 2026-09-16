import { Link } from "react-router-dom";
import {
  ArrowRight,
  BarChart3,
  Briefcase,
  CheckCircle2,
  Search,
  Users,
} from "lucide-react";
import Button from "../components/common/Button";
import PageContainer from "../components/layout/PageContainer";

const features = [
  {
    icon: Search,
    title: "Job Discovery",
    description:
      "Find jobs based on custom criteria — title, skills, location, remote options, and more.",
  },
  {
    icon: CheckCircle2,
    title: "Smart Matching",
    description:
      "Compare job requirements with your team's configured skills using transparent rule-based scoring.",
  },
  {
    icon: Users,
    title: "Team Management",
    description:
      "Assign jobs to team members and keep everyone aligned on who's responsible for what.",
  },
  {
    icon: Briefcase,
    title: "Application Tracking",
    description:
      "Track application status, dates, and notes. Your team applies manually — JobBot keeps records.",
  },
  {
    icon: BarChart3,
    title: "Analytics",
    description:
      "Monitor team activity, daily applications, and performance metrics from one dashboard.",
  },
];

const stats = [
  { value: "500+", label: "Jobs tracked" },
  { value: "4", label: "Team members" },
  { value: "98%", label: "Match accuracy" },
  { value: "24/7", label: "Dashboard access" },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-white">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-brand-50 via-white to-white" />
        <PageContainer className="relative py-20 sm:py-28 lg:py-32">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-4 py-1.5 text-sm font-medium text-brand-700">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-600" />
              Team job discovery platform
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Find the right jobs.
              <span className="mt-1 block text-brand-600">
                Let your team focus on applying.
              </span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-600">
              JobBot helps teams discover, filter, assign, and track job
              opportunities in one place. Collect relevant roles from supported
              sources, match them to your skills, and manage applications without
              the chaos of spreadsheets.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button as={Link} to="/signup" size="lg">
                Get Started
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button as={Link} to="/#features" variant="secondary" size="lg">
                Explore Features
              </Button>
            </div>
          </div>

          {/* Preview card */}
          <div className="mx-auto mt-16 max-w-4xl">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-200/50">
              <div className="flex items-center gap-2 border-b border-slate-100 bg-slate-50 px-4 py-3">
                <span className="h-3 w-3 rounded-full bg-red-400" />
                <span className="h-3 w-3 rounded-full bg-yellow-400" />
                <span className="h-3 w-3 rounded-full bg-green-400" />
                <span className="ml-2 text-xs text-slate-400">JobBot Dashboard</span>
              </div>
              <div className="grid gap-4 p-6 sm:grid-cols-3">
                {[
                  { label: "Jobs Found", value: "128", color: "bg-blue-50 text-blue-700" },
                  { label: "Applications", value: "47", color: "bg-green-50 text-green-700" },
                  { label: "Pending", value: "12", color: "bg-amber-50 text-amber-700" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-slate-100 p-4"
                  >
                    <p className="text-xs font-medium text-slate-500">{stat.label}</p>
                    <p className={`mt-1 text-2xl font-bold ${stat.color.split(" ")[1]}`}>
                      {stat.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </PageContainer>
      </section>

      {/* Features */}
      <section id="features" className="py-20 sm:py-24">
        <PageContainer>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Everything your team needs
            </h2>
            <p className="mt-4 text-lg text-slate-600">
              From discovery to application tracking — built for small teams who
              want clarity, not complexity.
            </p>
          </div>

          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <article
                key={feature.title}
                className="group rounded-2xl border border-slate-200 bg-white p-6 transition-shadow hover:shadow-md"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-100">
                  <feature.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-slate-900">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">
                  {feature.description}
                </p>
              </article>
            ))}
          </div>
        </PageContainer>
      </section>

      {/* Stats */}
      <section className="border-y border-slate-200 bg-white py-16">
        <PageContainer>
          <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl font-bold text-brand-600 sm:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm text-slate-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </PageContainer>
      </section>

      {/* About / CTA */}
      <section id="about" className="py-20 sm:py-24">
        <PageContainer>
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
            <div className="grid lg:grid-cols-2">
              <div className="p-8 sm:p-12">
                <h2 className="text-3xl font-bold tracking-tight text-slate-900">
                  Built for teams, not bots
                </h2>
                <p className="mt-4 text-slate-600 leading-relaxed">
                  JobBot never auto-submits applications. Your team opens the
                  original job URL, applies themselves, and updates status in
                  JobBot. We focus on discovery, organization, and tracking —
                  the parts that actually need a system.
                </p>
                <ul className="mt-6 space-y-3">
                  {[
                    "Official job source APIs — no scraping",
                    "Transparent skill-based matching",
                    "Role-based team access",
                    "Activity logs for accountability",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-slate-600">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <Button as={Link} to="/signup">
                    Start for free
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              <div className="flex items-center justify-center bg-slate-50 p-8 sm:p-12">
                <div className="w-full max-w-sm space-y-3">
                  {[
                    { name: "Hassan", apps: 47, bar: "w-[85%]" },
                    { name: "Ali", apps: 39, bar: "w-[70%]" },
                    { name: "Ahmed", apps: 52, bar: "w-[95%]" },
                    { name: "Usman", apps: 44, bar: "w-[80%]" },
                  ].map((member) => (
                    <div
                      key={member.name}
                      className="rounded-xl border border-slate-200 bg-white p-4"
                    >
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-medium text-slate-900">{member.name}</span>
                        <span className="text-slate-500">{member.apps} applications</span>
                      </div>
                      <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
                        <div
                          className={`h-full rounded-full bg-brand-500 ${member.bar}`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </PageContainer>
      </section>
    </>
  );
}
