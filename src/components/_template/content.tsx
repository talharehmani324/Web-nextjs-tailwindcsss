"use client"
import React from "react"
import { Link } from "@nextui-org/react"
import NextLink from "next/link"

export const Content = () => (
  <div className="h-full lg:px-6">
    <div className="mx-auto flex w-full max-w-[90rem] flex-col justify-center gap-3  px-4 py-5 lg:px-0">
      <div className="flex  flex-wrap justify-between">
        <Link
          href="/accounts"
          as={NextLink}
          color="primary"
          className="cursor-pointer"
        >
          View All
        </Link>
      </div>
    </div>
  </div>
)
