import { tokenClaim } from "../user.type";
import "express";

declare global {
  namespace Express {
    interface Request {
      isMobile?: boolean;
      payload?: tokenClaim;
    }
  }
}

export {}; 