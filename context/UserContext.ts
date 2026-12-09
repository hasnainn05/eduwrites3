import { createContext, Dispatch, SetStateAction } from "react";

export type TUser = {
  _id: string;
  name: string;
  email: string;
  role: string;
  createdAt: string;
  provider?: string;
  avatar?: string;
  /** false until the email is confirmed with the 6-digit code. */
  emailVerified?: boolean;
  hasPassword?: boolean;
};

type TUserContext = {
  user: TUser | null;
  isLoading: boolean;
  setUser: Dispatch<SetStateAction<TUser | null>>;
};

export const UserContext = createContext<TUserContext | null>(null);
