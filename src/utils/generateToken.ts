import jwt from "jsonwebtoken";

export default function generateToken(id: string) {
  return jwt.sign({ id }, process.env.JWT_SECRET ?? "dev_secret", { expiresIn: "7d" });
}
