import { createCrudController } from "../../common/utils/crudController.js";
import { reviewService } from "./review.service.js";
export default createCrudController(reviewService);
