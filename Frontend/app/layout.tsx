import type { Metadata } from "next";
import "./globals.css";
import { SuccessPopup } from "../src/shared/ui/success-popup";
import { ErrorPopup } from "../src/shared/ui/error-popup";
import { RequestIndicator } from "../src/shared/ui/request-indicator";

export const metadata: Metadata = {
  title: "RecruitFlow | Recruitment workspace",
  description: "Recruitment operations workspace",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" suppressHydrationWarning><body><RequestIndicator/><ErrorPopup/><SuccessPopup/>{children}</body></html>;
}
