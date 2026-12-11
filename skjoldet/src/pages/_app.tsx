import type { AppProps } from "next/app";
import "../app/globals.css";
import "./index.css";

export default function PagesApp({ Component, pageProps }: AppProps) {
  return <Component {...pageProps} />;
}
