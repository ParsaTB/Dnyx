import { DnsProfile } from "../../../../../shared/types";


export type Notice = {
  tone: "success" | "error";
  text: string;
} | null;

export type ProfileInput = Omit<DnsProfile, "id"> & {
  id?: string;
};
