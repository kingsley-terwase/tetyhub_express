import { publicRoutes } from "./namedRoutes/publicRoutes";
import { adminRoutes } from "./namedRoutes/adminRoutes";
import { sellerRoutes } from "./namedRoutes/sellerRoutes";
import { customerRoutes } from "./namedRoutes/customerRoutes";

export const namedRoutes = { ...publicRoutes, ...adminRoutes, ...sellerRoutes, ...customerRoutes };
