import Department from "./department.model.js";
import { createCrudService } from "../../common/utils/crudService.js";
export const departmentService = createCrudService(Department);
