"use client"
// import type { Metadata } from "next"
import { Layout } from "@/components/layout/layout"
import isAuth from "@/components/auth/isAuth";

// export const metadata: Metadata = {
//   title: "IAM | Providers | Inariam",
//   description: "Access Management",
// }

function IAmLayout({ children }: { children: React.ReactNode }) {
  return <Layout>{children}</Layout>
}

export default isAuth(IAmLayout)
