import crypto from "crypto";
import { NextRequest } from "next/server";

export const ADMIN_COOKIE_NAME = "nsqc_admin_auth";

/**
 * Returns the configured admin password.
 * In production, ADMIN_PASSWORD must be explicitly configured (no public fallback).
 */
export function getExpectedAdminPassword(): string {
  const configured = process.env.ADMIN_PASSWORD?.trim();
  if (configured) return configured;
  if (process.env.NODE_ENV === "production") return "";
  return "quantum2026admin";
}

/**
 * Derives a deterministic HMAC-SHA256 session token from the configured password.
 */
export function getAdminSessionToken(): string {
  const password = getExpectedAdminPassword();
  if (!password) return "";
  const salt = process.env.ADMIN_SESSION_SECRET || "nsqc_2026_admin_session_salt";
  return crypto.createHmac("sha256", salt).update(password).digest("hex");
}

/**
 * Verifies whether an incoming request carries a valid admin cookie or Bearer token.
 */
export function checkAdminAuth(req: NextRequest): boolean {
  const expectedKey = getExpectedAdminPassword();
  const expectedToken = getAdminSessionToken();
  if (!expectedKey || !expectedToken) return false;

  const cookie = req.cookies.get(ADMIN_COOKIE_NAME)?.value;
  const authHeader = req.headers.get("authorization");

  if (cookie && cookie === expectedToken) return true;
  if (authHeader && authHeader === `Bearer ${expectedKey}`) return true;
  return false;
}
