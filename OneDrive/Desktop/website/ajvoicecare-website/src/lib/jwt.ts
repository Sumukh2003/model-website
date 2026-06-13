import jwt from "jsonwebtoken";

export function signToken(adminId: number) {
  return jwt.sign({ adminId }, process.env.JWT_SECRET!, {
    expiresIn: "1d",
  });
}

export function verifyToken(token: string) {
  return jwt.verify(token, process.env.JWT_SECRET!);
}
