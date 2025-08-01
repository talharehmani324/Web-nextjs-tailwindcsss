"use client"
import { Title } from "@/components/shared/atoms"
import { AdminMenu } from "@/components/shared/molecules"
import React from "react"

export default function TemplateLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="h-screen w-full overflow-hidden">
      <section className="darkGradient h-auto  w-full overflow-hidden">
        <AdminMenu Counter={300} />
      </section>
      <div className="flex h-full w-full items-center justify-center">
        <aside
          className="hidden h-full w-1/4 border-r border-gray-600 xl:block"
          style={{
            background:
              "radial-gradient(circle at 18.7% 37.8%, rgb(250, 250, 250) 0%, rgb(225, 234, 238) 90%)",
          }}
        >
          <Title>Sidebar</Title>
          <div className="flex h-auto w-full flex-col items-center justify-center gap-5">
            {/*  Sidebar*/}
          </div>
        </aside>
        <aside className="h-full w-full overflow-y-scroll pb-20 xl:w-3/4 ">
          {children}
        </aside>
      </div>
    </div>
  )
}
