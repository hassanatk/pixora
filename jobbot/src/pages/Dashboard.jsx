import { Link } from "react-router-dom";
import { LogOut } from "lucide-react";
import Button from "../components/common/Button";
import PageContainer from "../components/layout/PageContainer";
import useAuth from "../hooks/useAuth";

export default function Dashboard() {
  const { user, signOut } = useAuth();

  const displayName =
    user?.user_metadata?.full_name ||
    user?.email?.split("@")[0] ||
    "there";

  const handleLogout = async () => {
    await signOut();
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <PageContainer className="py-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <p className="text-sm font-medium text-brand-600">Dashboard</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
            Good morning, {displayName} 👋
          </h1>
          <p className="mt-2 text-slate-600">
            You&apos;re signed in. The full dashboard layout, stats, and sidebar
            will be added in Phase 3.
          </p>

          <div className="mt-6 rounded-xl border border-slate-100 bg-slate-50 p-4 text-sm text-slate-600">
            <p>
              <span className="font-medium text-slate-900">Signed in as:</span>{" "}
              {user?.email}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button as={Link} to="/">
              Back to Home
            </Button>
            <Button variant="secondary" onClick={handleLogout}>
              <LogOut className="h-4 w-4" />
              Logout
            </Button>
          </div>
        </div>
      </PageContainer>
    </div>
  );
}
