import "@fontsource-variable/inter";
import "./globals.css";
import Providers from "@/theme/ThemeProvider";
export const metadata = { title: "Loblaws | Product collection" };
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <header className="border-b border-line bg-white">
            <div className="mx-auto flex max-w-7xl items-center gap-2 px-4 py-5 sm:px-8">
              <span
                aria-hidden
                className="size-8 rounded-br-2xl border-b-8 border-l-8 border-brand p-0.5"
              >
                <span className="block size-full rounded-br-lg bg-orange" />
              </span>
              <span className="text-2xl font-extrabold tracking-tight">
                Loblaws
              </span>
            </div>
          </header>
          <main className="mx-auto max-w-7xl px-4 py-8 sm:px-8">
            {children}
          </main>
        </Providers>
      </body>
    </html>
  );
}
