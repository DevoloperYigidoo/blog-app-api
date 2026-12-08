import { AccessPayload } from "../schemas/auth.schemas.ts";

declare global {
    namespace Express {
        interface Request {
            user:AccessPayload
        }
    }
}

declare global {
    namespace Express {
        interface Request {
            validatedParam?:Glo
        }
    }
}