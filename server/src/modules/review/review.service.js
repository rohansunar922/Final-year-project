import Review from "./review.model.js";
import { createCrudService } from "../../common/utils/crudService.js";
export const reviewService = createCrudService(Review, { populate: "patient doctor" });
