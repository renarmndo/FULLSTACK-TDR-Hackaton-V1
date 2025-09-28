"use client";

import * as Toast from "@radix-ui/react-toast";
import { createContext, useContext, useState, useCallback } from "react";

// 1. Buat Context untuk Toast
const ToastContext = createContext(null);

// 2. Buat Provider yang akan membungkus aplikasi Anda
export function ToastProvider({ children }) {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [type, setType] = useState("success");

  // Fungsi untuk memunculkan toast, dibungkus useCallback agar stabil
  const showToast = useCallback((msg, status = "success") => {
    setMessage(msg);
    setType(status);
    setOpen(true);

    // Otomatis tutup setelah beberapa detik
    const timer = setTimeout(() => {
      setOpen(false);
    }, 4000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <Toast.Provider swipeDirection="right">
        <Toast.Root
          open={open}
          onOpenChange={setOpen}
          className={`data-[state=open]:animate-in data-[state=closed]:animate-out data-[swipe=end]:animate-out data-[state=open]:slide-in-from-top-[100%] data-[state=open]:sm:slide-in-from-bottom-full fixed top-0 z-[100] flex w-full flex-col-reverse p-4 sm:bottom-0 sm:right-0 sm:top-auto sm:flex-col md:max-w-[420px]
          ${
            type === "success" ? "bg-green-600" : "bg-red-600"
          } text-white rounded-lg px-4 py-3 shadow-lg`}
        >
          <Toast.Title className="font-bold text-md">
            {type === "success" ? "Berhasil" : "Gagal"}
          </Toast.Title>
          <Toast.Description className="text-sm">{message}</Toast.Description>
        </Toast.Root>

        <Toast.Viewport className="fixed bottom-4 right-4 w-full md:w-[320px] z-50" />
      </Toast.Provider>
    </ToastContext.Provider>
  );
}

// 3. Buat custom hook untuk mempermudah penggunaan
export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast harus digunakan di dalam ToastProvider");
  }
  return context;
}
