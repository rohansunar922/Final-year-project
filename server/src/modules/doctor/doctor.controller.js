import { createCrudController } from "../../common/utils/crudController.js";
import { doctorService } from "./doctor.service.js";
export default createCrudController(doctorService);
