import {
  createTable,
  schemaMigrations,
} from '@nozbe/watermelondb/Schema/migrations';
import mySchema from './schema';

// Version 1 already contains carts and cart_items. Create the catalog, user,
// favourites, and order tables added in version 2 without dropping local carts.
const existingTables = new Set(['carts', 'cart_items']);

export default schemaMigrations({
  migrations: [
    {
      toVersion: 2,
      steps: Object.values(mySchema.tables)
        .filter(table => !existingTables.has(table.name))
        .map(table =>
          createTable({ name: table.name, columns: table.columnArray }),
        ),
    },
  ],
});
