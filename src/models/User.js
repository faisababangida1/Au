import { db } from './db.js';

const User = {
  create: async (userData) => {
    const [id] = await db('users').insert(userData);
    return { id, ...userData };
  },
  findByEmail: async (email) => {
    return db('users').where({ email }).first();
  },
  findById: async (id) => {
    return db('users').where({ id }).first();
  }
};

export default User;
