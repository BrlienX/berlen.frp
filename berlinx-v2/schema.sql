CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    description TEXT,
    category TEXT NOT NULL,
    price REAL NOT NULL,
    delivery_time TEXT DEFAULT 'Minutes',
    badge TEXT,
    status TEXT DEFAULT 'active',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    product_id INTEGER NOT NULL,
    imei TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT,
    status TEXT DEFAULT 'pending',
    payment_status TEXT DEFAULT 'unpaid',
    payment_method TEXT,
    transaction_id TEXT,
    whatsapp_sent INTEGER DEFAULT 0,
    admin_notified INTEGER DEFAULT 0,
    notes TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (product_id) REFERENCES products(id)
);

CREATE TABLE IF NOT EXISTS order_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    order_id INTEGER NOT NULL,
    action TEXT NOT NULL,
    details TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (order_id) REFERENCES orders(id)
);

CREATE TABLE IF NOT EXISTS coupons (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    code TEXT UNIQUE NOT NULL,
    discount_type TEXT DEFAULT 'percentage',
    discount_value REAL NOT NULL,
    max_uses INTEGER,
    used_count INTEGER DEFAULT 0,
    valid_from DATETIME,
    valid_until DATETIME,
    status TEXT DEFAULT 'active'
);

INSERT INTO products (name, description, category, price, delivery_time, badge) VALUES
('Samsung FRP Unlock ⭐', '[Android 11/12/13/14] - WORK ID', 'samsung_frp', 14.60, '5-15 Minutes', 'popular'),
('Samsung FRP WW Android 11-14', '[Listed Model Only] - Work ID', 'samsung_frp', 11.95, '10-30 Minutes', NULL),
('Samsung FRP Android 15', '[Latest] - All Models Supported', 'samsung_frp', 19.99, '15-45 Minutes', 'new'),
('Samsung MDM Remove', '[Enterprise] - Full Access Restore', 'samsung_frp', 24.50, '1-2 Hours', 'premium'),
('Tecno/Infinix/itel MDM Unlock', '[24-72 Hour] Stable - Sat & Sun OFF', 'tecno_mdm', 9.00, '24-72 Hours', 'stable'),
('Tecno MDM Refund Request', 'Within 12 Hour [Master Source 2]', 'tecno_mdm', 0.00, '12 Hours', NULL),
('Tecno/Infinix/itel MDM Unlock ⭐', '[Premium] 1-24 Hour [Direct Source]', 'tecno_mdm', 15.00, '1-24 Hours', 'premium'),
('Itel MDM Fast Unlock', '[Express] 30 Minutes - Direct Server', 'tecno_mdm', 12.50, '30 Minutes', 'fast'),
('iCloud Remove Clean', '[Clean IMEI] - Full Unlock', 'iphone', 29.99, '1-3 Days', 'popular'),
('iPhone Carrier Unlock', '[All Carriers] - Permanent', 'iphone', 19.99, 'Instant', NULL),
('iPhone FMI OFF', '[Lost Mode Supported]', 'iphone', 34.50, '2-5 Days', 'premium'),
('iPhone MDM Bypass', '[Corporate] - Full Access', 'iphone', 22.00, '30 Minutes', NULL),
('Xiaomi Mi Account Remove', '[All Models] - FRP + Account', 'other', 8.50, '10-20 Minutes', NULL),
('OPPO/Realme FRP Unlock', '[ColorOS] - All Versions', 'other', 7.00, '5-15 Minutes', NULL),
('Huawei ID Remove', '[EMUI/HarmonyOS]', 'other', 13.00, '30-60 Minutes', NULL),
('Nokia FRP Bypass', '[Android One] - Fast Service', 'other', 5.50, '5-10 Minutes', 'fast');

INSERT INTO coupons (code, discount_type, discount_value, max_uses, valid_from, valid_until) VALUES
('BERLIN10', 'percentage', 10, 100, '2026-01-01', '2026-12-31'),
('WELCOME5', 'fixed', 5, 50, '2026-01-01', '2026-12-31'),
('FLASH20', 'percentage', 20, 20, '2026-06-01', '2026-06-30');
