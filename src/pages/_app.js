import "@/styles/globals.css";
import Head from "next/head";
import Header from "../../components/Header";
import Sidebar from "../../components/Sidebar";

import { Josefin_Sans } from "next/font/google";
import { useRouter } from "next/router";
import { useState } from "react";
import { Toaster } from "react-hot-toast";

const josefin = Josefin_Sans({
  subsets: ["latin"],
  display: "swap",
});

export default function App({ Component, pageProps }) {
  const router = useRouter();
  const hideLayout = router.pathname === "/login";

  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
        }}
      />
      <Head>
        <title>The Wild Oasis</title>
        <link rel="icon" href="/logo.png" />
      </Head>

      <div
        className={`${josefin.className} antialiased bg-background text-default min-h-screen`}
      >
        {!hideLayout && <Header onMenuClick={() => setSidebarOpen(true)} />}

        <div className="flex">
          {!hideLayout && (
            <Sidebar
              isOpen={sidebarOpen}
              onClose={() => setSidebarOpen(false)}
            />
          )}

          <main
            className={`flex-1
              ${hideLayout ? "" : "md:ml-60 px-6 py-6 mt-16 transition-all duration-300 md:transition-none"}
            `}
          >
            <Component {...pageProps} />
          </main>
        </div>
      </div>
    </>
  );
}
