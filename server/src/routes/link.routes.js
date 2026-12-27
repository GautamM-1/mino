import { Router } from "express";
import {
  createLink,
  getLinks,
  getLinkById,
  updateLink,
  deleteLink,
} from "../controllers/link.controller.js";
import { verifyJWT, optionalAuth } from "../middlewares/auth.middleware.js";
import { validate } from "../middlewares/validate.middleware.js";
import {
  createLinkSchema,
  updateLinkSchema,
  linkIdParamSchema,
  listLinksQuerySchema,
} from "../validators/link.validator.js";

const router = Router();

router
  .route("/")
  .post(optionalAuth, validate({ body: createLinkSchema }), createLink)
  .get(verifyJWT, validate({ query: listLinksQuerySchema }), getLinks);

router
  .route("/:id")
  .get(verifyJWT, validate({ params: linkIdParamSchema }), getLinkById)
  .patch(
    verifyJWT,
    validate({ params: linkIdParamSchema, body: updateLinkSchema }),
    updateLink
  )
  .delete(verifyJWT, validate({ params: linkIdParamSchema }), deleteLink);

export default router;
