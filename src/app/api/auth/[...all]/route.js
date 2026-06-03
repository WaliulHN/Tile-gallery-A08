import { auth } from "@/lib/auth";

export const GET = (req) => {
  return auth.handler(req);
};

export const POST = (req) => {
  return auth.handler(req);
};