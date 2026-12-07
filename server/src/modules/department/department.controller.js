import { createCrudController } from "../../common/utils/crudController.js";
import { departmentService } from "./department.service.js";
export default createCrudController(departmentService);
