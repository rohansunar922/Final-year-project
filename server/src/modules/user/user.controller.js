import { createCrudController } from "../../common/utils/crudController.js";
import { userService } from "./user.service.js";
export default createCrudController(userService);
