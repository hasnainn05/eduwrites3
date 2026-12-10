"use client";

import { createContext, useContext } from "react";

export type AdminAccount = {
  _id: string;
  name: string;
  email: string;
  role: "admin" | "super_admin";
  hasPassword: boolean;
};

const Ctx = createContext<{ account: AdminAccount | null; setAccount: (a: AdminAccount) => void }>({
  account: null,
  setAccount: () => {},
});

export const AdminAccountProvider = Ctx.Provider;

/** The signed-in admin (loaded once by the admin layout). */
export const useAdminAccount = () => useContext(Ctx);
