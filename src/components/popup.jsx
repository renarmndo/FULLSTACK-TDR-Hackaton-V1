"use client";
import * as Toast from "@radix-ui/react-toast";
import { useState } from "react";

export default function RadixToastExample() {
  const [open, setOpen] = useState(false);

  return (
    <Toast.Provider swipeDirection="right">
      <button
        onClick={() => setOpen(true)}
        className="px-4 py-2 bg-blue-600 text-white rounded"
      >
        Show Toast
      </button>

      <Toast.Root
        className="bg-white border shadow-lg rounded p-4 flex items-center gap-2"
        open={open}
        onOpenChange={setOpen}
      >
        <Toast.Title className="font-bold">Login Berhasil</Toast.Title>
        <Toast.Description className="text-sm text-gray-600">
          Selamat datang kembali 👋
        </Toast.Description>
      </Toast.Root>

      <Toast.Viewport className="fixed bottom-4 right-4 w-96 max-w-[90vw] z-50" />
    </Toast.Provider>
  );
}
