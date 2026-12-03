import { appSchema, tableSchema } from '@nozbe/watermelondb';

// Mongoose ObjectIds are stored as server_id strings. Embedded arrays become
// separate tables so they can be queried and updated offline.
export const mySchema = appSchema({
  version: 2,
  tables: [
    tableSchema({
      name: 'users',
      columns: [
        { name: 'server_id', type: 'string', isOptional: true, isIndexed: true },
        { name: 'username', type: 'string', isOptional: true },
        { name: 'email', type: 'string', isOptional: true, isIndexed: true },
        { name: 'phone', type: 'string', isOptional: true, isIndexed: true },
        { name: 'avatar', type: 'string', isOptional: true },
        { name: 'phone_verified', type: 'boolean' },
        { name: 'zone_id', type: 'string', isOptional: true },
        { name: 'area_id', type: 'string', isOptional: true },
        { name: 'created_at', type: 'number', isOptional: true },
        { name: 'updated_at', type: 'number', isOptional: true },
      ],
    }),
    tableSchema({
      name: 'categories',
      columns: [
        { name: 'server_id', type: 'string', isOptional: true, isIndexed: true },
        { name: 'name', type: 'string', isIndexed: true },
        { name: 'image', type: 'string', isOptional: true },
        { name: 'color', type: 'string', isOptional: true },
        { name: 'sort_order', type: 'number' },
        { name: 'created_at', type: 'number', isOptional: true },
        { name: 'updated_at', type: 'number', isOptional: true },
      ],
    }),
    tableSchema({
      name: 'brands',
      columns: [
        { name: 'server_id', type: 'string', isOptional: true, isIndexed: true },
        { name: 'name', type: 'string', isIndexed: true },
        { name: 'created_at', type: 'number', isOptional: true },
        { name: 'updated_at', type: 'number', isOptional: true },
      ],
    }),
    tableSchema({
      name: 'banners',
      columns: [
        { name: 'server_id', type: 'string', isOptional: true, isIndexed: true },
        { name: 'title', type: 'string' },
        { name: 'subtitle', type: 'string', isOptional: true },
        { name: 'image', type: 'string', isOptional: true },
        { name: 'sort_order', type: 'number' },
        { name: 'active', type: 'boolean' },
        { name: 'created_at', type: 'number', isOptional: true },
        { name: 'updated_at', type: 'number', isOptional: true },
      ],
    }),
    tableSchema({
      name: 'products',
      columns: [
        { name: 'server_id', type: 'string', isOptional: true, isIndexed: true },
        { name: 'name', type: 'string', isIndexed: true },
        { name: 'unit', type: 'string' },
        { name: 'price', type: 'number' },
        { name: 'discount_price', type: 'number', isOptional: true },
        // WatermelonDB columns are scalar; serialize the server's images array as JSON.
        { name: 'images_json', type: 'string' },
        { name: 'description', type: 'string', isOptional: true },
        { name: 'nutrition', type: 'string', isOptional: true },
        { name: 'category_id', type: 'string', isIndexed: true },
        { name: 'brand_id', type: 'string', isOptional: true, isIndexed: true },
        { name: 'rating', type: 'number' },
        { name: 'review_count', type: 'number' },
        { name: 'stock', type: 'number' },
        { name: 'is_exclusive', type: 'boolean' },
        { name: 'is_best_selling', type: 'boolean' },
        { name: 'created_at', type: 'number', isOptional: true },
        { name: 'updated_at', type: 'number', isOptional: true },
      ],
    }),
    tableSchema({
      name: 'carts',
      columns: [
        { name: 'user_id', type: 'string', isIndexed: true },
        { name: 'server_id', type: 'string', isOptional: true, isIndexed: true },
        { name: 'created_at', type: 'number', isOptional: true },
        { name: 'updated_at', type: 'number', isOptional: true },
      ],
    }),
    tableSchema({
      name: 'cart_items',
      columns: [
        { name: 'cart_id', type: 'string', isIndexed: true },
        { name: 'product_id', type: 'string', isIndexed: true },
        { name: 'quantity', type: 'number' },
        { name: 'server_id', type: 'string', isOptional: true, isIndexed: true },
      ],
    }),
    tableSchema({
      name: 'favourites',
      columns: [
        { name: 'user_id', type: 'string', isIndexed: true },
        { name: 'product_id', type: 'string', isIndexed: true },
      ],
    }),
    tableSchema({
      name: 'orders',
      columns: [
        { name: 'server_id', type: 'string', isOptional: true, isIndexed: true },
        { name: 'user_id', type: 'string', isIndexed: true },
        { name: 'subtotal', type: 'number' },
        { name: 'status', type: 'string' },
        { name: 'delivery_address', type: 'string', isOptional: true },
        { name: 'created_at', type: 'number', isOptional: true },
        { name: 'updated_at', type: 'number', isOptional: true },
      ],
    }),
    tableSchema({
      name: 'order_items',
      columns: [
        { name: 'order_id', type: 'string', isIndexed: true },
        { name: 'product_id', type: 'string', isIndexed: true },
        { name: 'name', type: 'string' },
        { name: 'unit', type: 'string', isOptional: true },
        { name: 'image', type: 'string', isOptional: true },
        { name: 'unit_price', type: 'number' },
        { name: 'quantity', type: 'number' },
        { name: 'line_total', type: 'number' },
      ],
    }),
  ],
});

export default mySchema;
