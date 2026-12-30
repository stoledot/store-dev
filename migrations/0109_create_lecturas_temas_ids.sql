CREATE TABLE IF NOT EXISTS lecturas_temas_ids (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    school_lectura_id INTEGER NOT NULL,
    html_id TEXT NOT NULL,
    name TEXT NOT NULL,
    full_name TEXT NOT NULL,
    FOREIGN KEY (school_lectura_id) REFERENCES school_lecturas(id) ON DELETE CASCADE
);

ALTER TABLE temas_planes_estudio_customers_lecturas
ADD COLUMN lecturas_temas_id INTEGER REFERENCES lecturas_temas_ids(id) ON DELETE CASCADE;

