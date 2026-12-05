let db = null;
let dbReadyPromise = null;

async function initDB() {
    try {
        console.log("1. Скриптът стартира!");
        const Database = window.__TAURI__?.sql;
        if (!Database) {
            throw new Error("window.__TAURI__.sql не е наличен.");
        }
        console.log("2. Библиотеката е заредена!");
        console.log("3. Опит за свързване със SQLite...");

        db = await Database.load('sqlite:agronav_v2.db');
        console.log("4. Успешна връзка! Създаване на таблици...");

        await db.execute(`
            CREATE TABLE IF NOT EXISTS gardens (
                id TEXT PRIMARY KEY,
                name TEXT NOT NULL,
                city TEXT,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP
            );
        `);
        console.log("5. Таблица 'gardens' е готова.");

        await db.execute(`
            CREATE TABLE IF NOT EXISTS crops (
                id TEXT PRIMARY KEY,
                garden_id TEXT,
                name TEXT NOT NULL,
                planting_date TEXT,
                variety TEXT,
                method TEXT,
                environment TEXT,
                soil TEXT,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP
            );
        `);
        console.log("6. Таблица 'crops' е готова.");

        await db.execute(`
            CREATE TABLE IF NOT EXISTS pending_crop_sync (
                local_id TEXT PRIMARY KEY,
                garden_id TEXT NOT NULL,
                crop_name TEXT NOT NULL,
                planting_date TEXT NOT NULL,
                variety TEXT DEFAULT '',
                method TEXT DEFAULT 'seedling',
                environment TEXT DEFAULT 'outdoor',
                soil TEXT DEFAULT 'standard',
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP
            );
        `);
        console.log("7. Таблица 'pending_crop_sync' е готова.");
        console.log("✅ Базата данни SQLite е готова за работа!");
        return db;
    } catch (error) {
        console.error("❌ ГРЕШКА ПРИ БАЗАТА ДАННИ:", error);
        return null;
    }
}

dbReadyPromise = initDB();

async function ensureDB() {
    if (db) return db;
    if (dbReadyPromise) return await dbReadyPromise;
    return null;
}

window.offlineDB = {
    ready: () => ensureDB(),
    addGarden: async (name, city) => {
        const activeDb = await ensureDB();
        if (!activeDb) return null;
        const id = crypto.randomUUID();
        await activeDb.execute('INSERT INTO gardens (id, name, city) VALUES ($1, $2, $3)', [id, name, city]);
        return { lastInsertId: id };
    },
    getGardens: async () => {
        const activeDb = await ensureDB();
        if (!activeDb) return [];
        return await activeDb.select('SELECT * FROM gardens ORDER BY created_at ASC');
    },
    saveGardensBulk: async (gardens) => {
        const activeDb = await ensureDB();
        if (!activeDb) return;
        await activeDb.execute('DELETE FROM gardens');
        for (let g of gardens) {
            await activeDb.execute(
                'INSERT INTO gardens (id, name, city) VALUES ($1, $2, $3)',
                [g.id, g.name, g.city || '']
            );
        }
        console.log("✅ Градините са кеширани локално!");
    },
    addCrop: async (gardenId, cropData) => {
        const activeDb = await ensureDB();
        if (!activeDb) return null;
        const id = cropData.id || crypto.randomUUID();
        const cropName = cropData.name || cropData.crop_name || "";
        await activeDb.execute(
            'INSERT INTO crops (id, garden_id, name, planting_date, variety, method, environment, soil) VALUES ($1, $2, $3, $4, $5, $6, $7, $8)',
            [id, gardenId, cropName, cropData.planting_date, cropData.variety || '', cropData.method || '', cropData.environment || '', cropData.soil || '']
        );
        return { lastInsertId: id };
    },
    updateCrop: async (cropId, cropData) => {
        const activeDb = await ensureDB();
        if (!activeDb) return;
        await activeDb.execute(
            'UPDATE crops SET planting_date = $1, variety = $2, method = $3, environment = $4, soil = $5 WHERE id = $6',
            [cropData.planting_date, cropData.variety || '', cropData.method || '', cropData.environment || '', cropData.soil || '', cropId]
        );
        await activeDb.execute(
            'UPDATE pending_crop_sync SET planting_date = $1, variety = $2, method = $3, environment = $4, soil = $5 WHERE local_id = $6',
            [cropData.planting_date, cropData.variety || '', cropData.method || '', cropData.environment || '', cropData.soil || '', cropId]
        );
    },
    deleteCrop: async (cropId) => {
        const activeDb = await ensureDB();
        if (!activeDb) return;
        await activeDb.execute('DELETE FROM crops WHERE id = $1', [cropId]);
        await activeDb.execute('DELETE FROM pending_crop_sync WHERE local_id = $1', [cropId]);
    },
    getCrops: async (gardenId) => {
        const activeDb = await ensureDB();
        if (!activeDb) return [];
        return await activeDb.select('SELECT * FROM crops WHERE garden_id = $1', [gardenId]);
    },
    saveCropsBulk: async (crops) => {
        const activeDb = await ensureDB();
        if (!activeDb) return;
        await activeDb.execute('DELETE FROM crops');
        for (let c of crops) {
            const cropName = c.name || c.crop_name || "";
            await activeDb.execute(
                'INSERT INTO crops (id, garden_id, name, planting_date, variety, method, environment, soil) VALUES ($1, $2, $3, $4, $5, $6, $7, $8)',
                [c.id, c.garden_id, cropName, c.planting_date, c.variety || '', c.method || '', c.environment || '', c.soil || '']
            );
        }
        console.log("✅ Културите са кеширани локално!");
    },
    getCropsByGarden: async (gardenId) => {
        const activeDb = await ensureDB();
        if (!activeDb) return [];
        return await activeDb.select('SELECT * FROM crops WHERE garden_id = $1', [gardenId]);
    },
    queueCropForSync: async (cropItem) => {
        const activeDb = await ensureDB();
        if (!activeDb) return;
        await activeDb.execute(
            `INSERT OR REPLACE INTO pending_crop_sync
             (local_id, garden_id, crop_name, planting_date, variety, method, environment, soil)
             VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
            [
                cropItem.id,
                cropItem.garden_id,
                cropItem.crop_name || cropItem.name || "",
                cropItem.planting_date,
                cropItem.variety || '',
                cropItem.method || 'seedling',
                cropItem.environment || 'outdoor',
                cropItem.soil || 'standard'
            ]
        );
    },
    getPendingCropsForSync: async () => {
        const activeDb = await ensureDB();
        if (!activeDb) return [];
        return await activeDb.select('SELECT * FROM pending_crop_sync ORDER BY created_at ASC');
    },
    removePendingCropSync: async (localId) => {
        const activeDb = await ensureDB();
        if (!activeDb) return;
        await activeDb.execute('DELETE FROM pending_crop_sync WHERE local_id = $1', [localId]);
    }
};
