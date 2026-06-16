import React from "react";
import { Switch } from "./ui/switch";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";

const ToggleMode = () => {
  const { setTheme, resolvedTheme } = useTheme();
  return (
    <div className="flex items-center gap-2">
      {/* icons switch dark-ligh mode */}
      <Switch
        checked={resolvedTheme === "dark"}
        onCheckedChange={(checked) => setTheme(checked ? "dark" : "light")}
        icon={
          resolvedTheme === "dark" ? (
            <Moon className="h-3 w-3 text-slate-800" />
          ) : (
            <Sun className="h-3 w-3 text-orange-500" />
          )
        }
        className="py-1"
      />
    </div>
  );
};

export default ToggleMode;
