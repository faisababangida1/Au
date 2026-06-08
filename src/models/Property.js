import { db } from './db.js';

const Property = {
  create: async (propertyData) => {
    const [id] = await db('properties').insert(propertyData);
    return { id, ...propertyData };
  },
  findAll: async (filters = {}) => {
    let query = db('properties');

    if (filters.location) {
      query = query.where('location', 'like', `%${filters.location}%`);
    }

    if (filters.minPrice) {
      query = query.where('price', '>=', filters.minPrice);
    }

    if (filters.maxPrice) {
      query = query.where('price', '<=', filters.maxPrice);
    }

    return query.select('*');
  },
  findById: async (id) => {
    return db('properties').where({ id }).first();
  },
  update: async (id, propertyData) => {
    await db('properties').where({ id }).update(propertyData);
    return db('properties').where({ id }).first();
  },
  delete: async (id) => {
    return db('properties').where({ id }).del();
  }
};

export default Property;
