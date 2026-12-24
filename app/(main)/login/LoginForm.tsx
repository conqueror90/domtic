"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { authClient } from "@/lib/auth-client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import { Loader2 } from "lucide-react";

interface LoginFormProps {
  heading?: string;
  logo?: {
    url: string;
    src: string;
    alt: string;
    title?: string;
  };
  buttonText?: string;
  className?: string;
}

const LoginForm = ({
  heading = "Connexion",
  logo = {
    url: "/",
    src: "/assets/logo-domtic.png",
    alt: "Domtic",
    title: "Domtic.dz",
  },
  buttonText = "Connexion",
  className,
}: LoginFormProps) => {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const result = await authClient.signIn.email({
        email,
        password,
      });

      if (result.error) {
        setError("Email ou mot de passe incorrect.");
        return;
      }

      router.replace("/admin");
      router.refresh();
    } catch {
      setError("Une erreur est survenue. Veuillez réessayer.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className={cn("min-h-screen bg-muted", className)}>
      <div className="flex min-h-screen items-center justify-center px-4 py-8">
        <div className="flex w-full max-w-sm flex-col items-center gap-6">
          {/* Logo */}
          <Link href={logo.url}>
            <Image
              src={logo.src}
              alt={logo.alt}
              title={logo.title}
              className="h-24 w-auto dark:invert"
              width={474}
              height={237}
              preload
            />
          </Link>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="flex w-full flex-col gap-4 rounded-md border bg-background px-6 py-8 shadow-md"
          >
            {heading && (
              <h1 className="text-center text-xl font-semibold">{heading}</h1>
            )}

            <Input
              type="email"
              placeholder="Email..."
              className="h-10 text-sm"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="username"
              required
            />

            <Input
              type="password"
              placeholder="Mot de passe..."
              className="h-10 text-sm"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
            />

            {error && (
              <p className="text-sm text-destructive" role="alert">
                {error}
              </p>
            )}

            <Button
              type="submit"
              disabled={loading}
              className="h-12 w-full text-base font-bold"
              size="xl"
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Connexion...
                </>
              ) : (
                buttonText
              )}
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
};

export { LoginForm };
