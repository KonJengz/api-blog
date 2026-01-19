import * as jose from "jose";

// Token payload type - ต้องมี index signature สำหรับ jose.JWTPayload
export interface TokenPayload {
  [key: string]: unknown;
}

// Get secret key as Uint8Array for jose
const getSecretKey = () => {
  const secret = process.env["JWT_SECRET"];
  return new TextEncoder().encode(secret);
};

// Token expiration times
const ACCESS_TOKEN_EXPIRES = "15m"; // 15 minutes
const REFRESH_TOKEN_EXPIRES = "7d"; // 7 days

/**
 * Generate access token using JWS (signed)
 */
export const generateAccessToken = async (
  payload: TokenPayload,
): Promise<string> => {
  return await new jose.SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(ACCESS_TOKEN_EXPIRES)
    .sign(getSecretKey());
};

/**
 * Generate refresh token using JWS (signed)
 */
export const generateRefreshToken = async (
  payload: TokenPayload,
): Promise<string> => {
  return await new jose.SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(REFRESH_TOKEN_EXPIRES)
    .sign(getSecretKey());
};

/**
 * Generate both access and refresh tokens
 */
export const generateTokens = async (
  payload: TokenPayload,
): Promise<{ accessToken: string; refreshToken: string }> => {
  const [accessToken, refreshToken] = await Promise.all([
    generateAccessToken(payload),
    generateRefreshToken(payload),
  ]);
  return { accessToken, refreshToken };
};

/**
 * Verify and decode JWS token
 */
export const verifyToken = async (
  token: string,
): Promise<TokenPayload | null> => {
  try {
    const { payload } = await jose.jwtVerify(token, getSecretKey());
    return payload as unknown as TokenPayload;
  } catch {
    return null;
  }
};

/**
 * Decode token without verification (useful for expired tokens)
 */
export const decodeToken = (token: string): TokenPayload | null => {
  try {
    const payload = jose.decodeJwt(token);
    return payload as unknown as TokenPayload;
  } catch {
    return null;
  }
};

// ============================================
// JWE (Encrypted tokens) - มีความปลอดภัยมากกว่า
// ============================================

// สร้าง 256-bit key สำหรับ JWE encryption
const getEncryptionKey = async (): Promise<Uint8Array> => {
  const secret = process.env["JWT_SECRET"] || "";
  // ใช้ SHA-256 hash เพื่อให้ได้ key ขนาด 256 bits (32 bytes) พอดี
  const hash = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(secret),
  );
  return new Uint8Array(hash);
};

/**
 * Generate encrypted token using JWE
 * ข้อดี: payload จะถูกเข้ารหัส ดูไม่ได้จาก client
 */
export const generateEncryptedToken = async (
  payload: TokenPayload,
  expiresIn: string = ACCESS_TOKEN_EXPIRES,
): Promise<string> => {
  const key = await getEncryptionKey();
  return await new jose.EncryptJWT(payload)
    .setProtectedHeader({ alg: "dir", enc: "A256GCM" })
    .setIssuedAt()
    .setExpirationTime(expiresIn)
    .encrypt(key);
};

/**
 * Verify and decrypt JWE token
 */
export const verifyEncryptedToken = async (
  token: string,
): Promise<TokenPayload | null> => {
  try {
    const key = await getEncryptionKey();
    const { payload } = await jose.jwtDecrypt(token, key);
    return payload as unknown as TokenPayload;
  } catch {
    return null;
  }
};
