import { createCrudController } from "../../common/utils/crudController.js";
import { patientService } from "./patient.service.js";
export default createCrudController(patientService);
