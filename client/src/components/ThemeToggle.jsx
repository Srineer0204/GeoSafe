import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={() => setDark(!dark)}
      className="cursor-pointer"
    >
      {dark ? "☀️ Light" : "🌙 Dark"}
    </Button>
  );
}

export default ThemeToggle;