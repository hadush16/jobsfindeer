import { useState } from "react";
import { LoginForm } from "@/components/login-form";
import { RegisterForm } from "@/components/register-form";
import { ThemeProvider } from "@/components/theme-provider";
import { ThemeToggle } from "@/components/theme-toggle";

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4 relative">
        <div className="absolute top-4 right-4">
          <ThemeToggle />
        </div>
        
        <div className="w-full max-w-md mb-8 text-center">
          <h1 className="text-2xl font-bold text-primary mb-2">JobFinder</h1>
          <p className="text-muted-foreground">
            {isLogin ? "Sign in to your account" : "Create your account"}
          </p>
        </div>

        {isLogin ? (
          <LoginForm 
            onSwitchToRegister={() => setIsLogin(false)}
          />
        ) : (
          <RegisterForm 
            onSwitchToLogin={() => setIsLogin(true)}
          />
        )}
      </div>
    </ThemeProvider>
  );
}
