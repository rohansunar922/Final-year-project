import Doctor from "./doctor.model.js";
import { createCrudService } from "../../common/utils/crudService.js";
export const doctorService = createCrudService(Doctor, { populate: "user department" });
