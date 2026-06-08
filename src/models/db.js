import knex from 'knex';

const db = knex({
  client: 'sqlite3',
  connection: {
    filename: './naijaprop.db'
  },
  useNullAsDefault: true
});

const initDb = async () => {
  const hasUsers = await db.schema.hasTable('users');
  if (!hasUsers) {
    await db.schema.createTable('users', table => {
      table.increments('id').primary();
      table.string('name').notNullable();
      table.string('email').unique().notNullable();
      table.string('password').notNullable();
      table.string('role').notNullable(); // tenant, landlord, agent
      table.timestamps(true, true);
    });
  }

  const hasProperties = await db.schema.hasTable('properties');
  if (!hasProperties) {
    await db.schema.createTable('properties', table => {
      table.increments('id').primary();
      table.string('title').notNullable();
      table.text('description');
      table.integer('price').notNullable();
      table.string('location').notNullable();
      table.string('images'); // stored as comma separated strings or JSON
      table.integer('owner_id').unsigned().references('id').inTable('users');
      table.timestamps(true, true);
    });
  }
};

export { db, initDb };
