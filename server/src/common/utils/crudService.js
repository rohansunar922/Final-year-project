import AppError from "../errors/AppError.js";

export const createCrudService = (Model, { populate = "", transform = (value) => value } = {}) => ({
  async list(query = {}) {
    const page = Math.max(Number.parseInt(query.page, 10) || 1, 1);
    const limit = Math.min(Math.max(Number.parseInt(query.limit, 10) || 20, 1), 100);
    const filter = { ...query };
    delete filter.page;
    delete filter.limit;
    const [items, total] = await Promise.all([
      Model.find(filter).populate(populate).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit),
      Model.countDocuments(filter),
    ]);
    return { items: items.map(transform), page, limit, total, pages: Math.ceil(total / limit) };
  },
  async get(id) {
    const item = await Model.findById(id).populate(populate);
    if (!item) throw new AppError("Record not found", 404);
    return transform(item);
  },
  async create(data) {
    const item = await Model.create(data);
    return transform(await item.populate(populate));
  },
  async update(id, data) {
    const item = await Model.findByIdAndUpdate(id, data, { new: true, runValidators: true }).populate(populate);
    if (!item) throw new AppError("Record not found", 404);
    return transform(item);
  },
  async remove(id) {
    const item = await Model.findByIdAndDelete(id);
    if (!item) throw new AppError("Record not found", 404);
    return transform(item);
  },
});
