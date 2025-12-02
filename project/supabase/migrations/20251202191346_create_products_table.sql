/*
  # Create products table for home appliances price comparison

  1. New Tables
    - `products`
      - `id` (uuid, primary key) - Unique identifier for each product
      - `name` (text) - Product name
      - `category` (text) - Product category (refrigerator, washing machine, etc.)
      - `brand` (text) - Product brand
      - `price` (decimal) - Current price
      - `original_price` (decimal, nullable) - Original price for discount calculation
      - `store` (text) - Store name
      - `image_url` (text) - Product image URL
      - `specifications` (jsonb, nullable) - Product specifications as JSON
      - `rating` (decimal, nullable) - Product rating (0-5)
      - `created_at` (timestamptz) - Creation timestamp
      - `updated_at` (timestamptz) - Last update timestamp

  2. Security
    - Enable RLS on `products` table
    - Add policy for public read access (product catalog is public)
    - Add policy for authenticated users to insert/update products
*/

CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  category text NOT NULL,
  brand text NOT NULL,
  price decimal(10,2) NOT NULL,
  original_price decimal(10,2),
  store text NOT NULL,
  image_url text NOT NULL,
  specifications jsonb DEFAULT '{}'::jsonb,
  rating decimal(2,1),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE products ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can view all products"
  ON products
  FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert products"
  ON products
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update products"
  ON products
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);
CREATE INDEX IF NOT EXISTS idx_products_brand ON products(brand);
CREATE INDEX IF NOT EXISTS idx_products_price ON products(price);
CREATE INDEX IF NOT EXISTS idx_products_name ON products USING gin(to_tsvector('portuguese', name));