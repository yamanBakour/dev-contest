import { Link, useLocation, useNavigate } from "react-router-dom";
import { Calendar, Users, FileText, LogOut, Stethoscope } from "lucide-react";
import { Button } from "~/components/ui/Button";
import { cn } from "~/lib/utils";
import { auth } from "~/lib/auth";

const menuItems = [
  { path: "/", icon: Calendar, label: "Appointments" },
  { path: "/patients", icon: Users, label: "Patients" },
  { path: "/appointments/new", icon: FileText, label: "New Appointment" },
];

export function Sidebar() {
  const location = useLocation();
  const user = auth.getUser();
  const navigate = useNavigate();

  return (
    <div className="flex h-full flex-col bg-slate-800 text-white">
      <div className="flex items-center gap-2 p-6 border-b border-slate-700">
        <Stethoscope className="h-8 w-8 text-blue-400" />
        <div>
          <h1 className="text-xl font-bold">MediCare</h1>
          <p className="text-sm text-slate-400">Medical Facility</p>
        </div>
      </div>

      <nav className="flex-1 space-y-2 p-4">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;

          return (
            <Link key={item.path} to={item.path}>
              <Button
                variant={isActive ? "secondary" : "ghost"}
                className={cn(
                  "w-full justify-start gap-3",
                  isActive ? "bg-slate-700" : "hover:bg-slate-700"
                )}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Button>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-700">
        <div className="mb-4 px-2">
          <p className="text-sm font-medium">{user?.name}</p>
          <p className="text-xs text-slate-400">{user?.role}</p>
        </div>
        <Button
          variant="ghost"
          className="w-full justify-start gap-3 text-red-400 hover:text-red-300 hover:bg-slate-700"
          onClick={() => {
            auth.logout();
            navigate("/login");
          }}
        >
          <LogOut className="h-4 w-4" />
          Logout
        </Button>
      </div>
    </div>
  );
}
