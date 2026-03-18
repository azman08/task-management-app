import jwt from "jsonwebtoken";

interface TokenPayload {
  userId: string;
  email: string;
}

export const generateAccessToken = (payload: TokenPayload): string => {
  const secret = process.env.JWT_ACCESS_SECRET;
  if (!secret) throw new Error("JWT_ACCESS_SECRET not defined");

  return jwt.sign(payload, secret, {
    expiresIn:
      (process.env.ACCESS_TOKEN_EXPIRY as jwt.SignOptions["expiresIn"]) ||
      "15m",
  });
};

export const generateRefreshToken = (payload: TokenPayload): string => {
  const secret = process.env.JWT_REFRESH_SECRET;
  if (!secret) throw new Error("JWT_REFRESH_SECRET not defined");

  return jwt.sign(payload, secret, {
    expiresIn:
      (process.env.REFRESH_TOKEN_EXPIRY as jwt.SignOptions["expiresIn"]) ||
      "7d",
  });
};

export const verifyAccessToken = (token: string): TokenPayload => {
  const secret = process.env.JWT_ACCESS_SECRET;
  if (!secret) throw new Error("JWT_ACCESS_SECRET not defined");
  return jwt.verify(token, secret) as TokenPayload;
};

export const verifyRefreshToken = (token: string): TokenPayload => {
  const secret = process.env.JWT_REFRESH_SECRET;
  if (!secret) throw new Error("JWT_REFRESH_SECRET not defined");
  return jwt.verify(token, secret) as TokenPayload;
};
