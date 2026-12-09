const catalog = [
  {
    line: "Advanced", flavor: "Arctic Fresh", weight: "3,3 oz",
    images: ["arctic-2.png", "arctic-1.png", "arctic-3.jpg"],
    taste: "Bạc hà mát lạnh",
    intro: "Arctic Fresh có vị bạc hà mát lạnh. Tuýp xanh băng nhỏ gọn, tiện để trong túi đồ cá nhân khi đi xa.",
    ingredients: "Hydrated silica, sorbitol, disodium pyrophosphate"
  },
  {
    line: "Whitening", flavor: "Brilliant Mint", weight: "147 g",
    images: ["brilliant-2.png", "brilliant-1.png", "brilliant-3.jpg"],
    taste: "Bạc hà the mát",
    intro: "Brilliant Mint có hương bạc hà the mát và bao bì tím trắng. Với khối lượng 147 g, đây là tuýp lớn nhất trong bốn phiên bản tại US Buy.",
    ingredients: "Hydrated silica, glycerin, sodium hexametaphosphate"
  },
  {
    line: "Advanced", flavor: "Radiant Mint", weight: "93 g",
    images: ["radiant-3.png", "radiant-1.png", "radiant-4.jpg"],
    taste: "Bạc hà tươi mát",
    intro: "Radiant Mint thuộc dòng Advanced, dễ nhận ra nhờ dải màu hồng trên nền xanh. Tuýp 93 g phù hợp với người thích vị bạc hà và muốn mang theo khi di chuyển.",
    ingredients: "Hydrated silica, sorbitol, disodium pyrophosphate"
  },
  {
    line: "Brilliance", flavor: "Vibrant Peppermint", weight: "130 g",
    images: ["vibrant-2.png", "vibrant-1.png", "vibrant-3.jpg"],
    taste: "Bạc hà cay",
    intro: "Vibrant Peppermint có vị bạc hà cay rõ nét. Phiên bản Brilliance 130 g có thân tuýp trắng ánh bạc, nhãn tím và nắp đứng.",
    ingredients: "Hydrated silica, glycerin, sodium hexametaphosphate"
  }
];

// Runs inside initializeSchema's transaction. Never recycle a previous order's product ID.
module.exports = function installCatalog(db) {
  const key = "us-buy-crest-dec-2026";
  if (db.prepare("SELECT 1 FROM app_migrations WHERE key = ?").get(key)) return;
  const category = db.prepare("SELECT id FROM product_categories WHERE slug = 'kem-danh-rang'").get();
  if (!category) throw new Error("Thiếu danh mục Kem đánh răng");
  const asset = name => "/assets/us-buy/" + name;
  const insert = db.prepare(`
    INSERT INTO products (id, name, price, category_id, image_url, gallery_images,
      description, detailed_description, specifications)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  const start = db.prepare(`SELECT MAX(id) + 1 AS id FROM (
    SELECT 5 AS id UNION ALL SELECT id FROM products UNION ALL SELECT product_id FROM order_items
  )`).get().id;
  for (const [index, item] of catalog.entries()) {
    const [cover, ...gallery] = item.images.map(asset);
    const name = "Kem đánh răng Crest 3D White " + item.line + " " + item.flavor + " – " + item.weight;
    const specs = [
      ["Thương hiệu", "Crest"], ["Dòng sản phẩm", "3D White " + item.line],
      ["Hương vị", item.taste + " (" + item.flavor + ")"], ["Khối lượng tịnh", item.weight],
      ["Quy cách", "1 tuýp"], ["Hoạt chất", "Sodium fluoride 0,243%"],
      ["Thành phần nổi bật", item.ingredients]
    ].map(([label, value]) => ({ label, value }));
    const detail = item.intro + "\n\nHydrated silica giúp làm sạch vết ố trên bề mặt răng khi chải. Công thức có fluoride giúp ngừa sâu răng." +
      "\n\nMỗi sản phẩm là một tuýp bán lẻ. Hộp nhiều tuýp trong ảnh minh họa bao bì gốc. Xem danh sách thành phần và hướng dẫn sử dụng trên tuýp trước khi dùng.";
    insert.run(start + index, name, 155000, category.id, cover, JSON.stringify(gallery),
      item.taste + " · 1 tuýp " + item.weight + ". Hỗ trợ làm sạch vết ố trên bề mặt răng.", detail,
      JSON.stringify(specs));
  }
  // Only archive the original shop's entries. Keep a recoverable copy before cascading reviews.
  db.exec(`
    CREATE TABLE us_buy_previous_products AS SELECT * FROM products
      WHERE (id = 1 AND name IN ('Kem đánh răng Sensodyne','Kem đánh răng Sensodyne – 100 g'))
         OR (id = 2 AND name IN ('Kem đánh răng Crest','Bàn chải Colgate Slimsoft Flex Clean Charcoal'))
         OR (id = 3 AND name = 'Kem đánh răng Crest')
         OR (id = 4 AND name = 'Hộp 50 tăm chỉ nha khoa')
         OR (id = 5 AND name = 'Miếng ngậm Listerine');
    CREATE TABLE us_buy_previous_reviews AS SELECT * FROM product_reviews
      WHERE product_id IN (SELECT id FROM us_buy_previous_products);
    DELETE FROM products WHERE id IN (SELECT id FROM us_buy_previous_products);
    UPDATE home_sections SET mode = 'auto', product_ids = '[]', revision = revision + 1
      WHERE EXISTS (SELECT 1 FROM json_each(product_ids) WHERE value IN (SELECT id FROM us_buy_previous_products));
  `);
  db.prepare("UPDATE product_categories SET image_url = ?, revision = revision + 1 WHERE id = ? AND image_url = '/kem-danh-rang.jpg'")
    .run(asset(catalog[0].images[0]), category.id);
  db.prepare("INSERT INTO app_migrations (key) VALUES (?)").run(key);
};
