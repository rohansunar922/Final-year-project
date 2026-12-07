import Appointment from "./appointment.model.js";
import { createCrudService } from "../../common/utils/crudService.js";
export const appointmentService = createCrudService(Appointment, { populate: "patient doctor" });
