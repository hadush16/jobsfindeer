import { ThemeProvider } from "../theme-provider";
import { UserHeader } from "../user-header";

export default function UserHeaderExample() {
  return (
    <ThemeProvider>
      <div className="bg-background min-h-screen">
        <UserHeader user={{ name: "John Doe" }} />
      </div>
    </ThemeProvider>
  );
}
