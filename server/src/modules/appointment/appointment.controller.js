import { createCrudController } from "../../common/utils/crudController.js";
import { appointmentService } from "./appointment.service.js";
export default createCrudController(appointmentService);
