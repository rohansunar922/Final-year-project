import Patient from "./patient.model.js";
import { createCrudService } from "../../common/utils/crudService.js";
export const patientService = createCrudService(Patient, { populate: "user" });
