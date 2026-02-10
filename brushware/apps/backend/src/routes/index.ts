import express from "express";
import signupRoutes from "./signup";
import authRoutes from "./auth-route"

import mockProtectedRoutes from "./mock-protected-route"
import getUserTypeRouter from "./get-user-type"; // Import the route
import customerRoutes from "./customer-route"
import staffAdminRoutes from "./staff-admin-route"
import orderRoutes from "./order-route"
import brushFileRoutes from "./brush-file-route"
import { isAuthenticated } from "../middlewares/auth-middleware";
const router = express.Router();

/**
 * @openapi
 *  tags:
 *   - name: Auth
 */


router.get("/health-check", async (req, res) => {
    return res.json({ status: "ok" });
});

router.use("/api", signupRoutes);

router.use("/api/auth", authRoutes);

router.use("/api", staffAdminRoutes);

// use isAuthenticated to protected route
router.use("/api/mock/protected", isAuthenticated, mockProtectedRoutes);

router.use("/api",getUserTypeRouter);

router.use("/api/orders", orderRoutes);

router.use("/api/customers", customerRoutes);

router.use(brushFileRoutes)


export default router;
