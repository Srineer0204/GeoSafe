import { Button } from "@/components/ui/button";
import ThemeToggle from "./ThemeToggle";
import { useContext } from "react";
import { AuthContext } from "@/context/AuthContext";

function Navbar({ sidebarOpen, setSidebarOpen }) {
  const { user, loading } = useContext(AuthContext);
  return (
    <header className="h-16 border-b border-border flex items-center justify-between px-6">
      <div className="flex items-center gap-3">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="cursor-pointer"
        >
          ☰
        </Button>

        <h1 className="text-xl font-bold">GeoSafe</h1>
      </div>

      <div className="flex items-center gap-4">
        {loading ? (
          <span>Checking session...</span>
        ) : user ? (
          <span>Logged In</span>
        ) : (
          <span>Guest</span>
        )}
        <ThemeToggle />
      </div>
    </header>
  );
}

export default Navbar;
