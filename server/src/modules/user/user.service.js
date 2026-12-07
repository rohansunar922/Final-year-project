import bcrypt from "bcrypt";
import User from "./user.model.js";
import { createCrudService } from "../../common/utils/crudService.js";

const safeUser = (user) => {
  const value = user?.toObject ? user.toObject() : { ...user };
  delete value.password;
  return value;
};
const base = createCrudService(User, { transform: safeUser });
export const userService = {
  ...base,
  async create(data) { return base.create({ ...data, password: await bcrypt.hash(data.password, 12) }); },
  async update(id, data) {
    const updates = { ...data };
    if (updates.password) updates.password = await bcrypt.hash(updates.password, 12);
    return base.update(id, updates);
  },
};
