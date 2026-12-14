"use client"

import * as React from "react"
import {
  Toaster,
  toast,
  useSonner,
  type ToastT,
  type ToasterProps,
} from "sonner"

export { Toaster, toast, useSonner }
export type { ToastT, ToasterProps }

function ToastProvider({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <Toaster />
    </>
  )
}

export { ToastProvider }