import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET ?? "dev_secret";

export interface AuthRequest extends Request {
  user?: {
    sub: number;
    email: string;
  };
}
// Middleware de autenticação para proteger rotas que requerem autenticação

export const authMiddleware = (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ message: "token não fornecido" });
  }

  const parts = authHeader.trim().split(/\s+/);

  if (parts.length !== 2) {
    return res.status(401).json({ message: "formato do token inválido" });
  }

  const [type, token] = parts;

  if (type !== "Bearer" || !token) {
    return res.status(401).json({ message: "formato do token inválido" });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET) as {
      sub: string;
      email?: string;
    };

    req.user = {
      sub: Number(decoded.sub),
      email: decoded.email ?? "",
    };

    return next();
  } catch {
    return res.status(401).json({ message: "token invalido" });
  }
};
