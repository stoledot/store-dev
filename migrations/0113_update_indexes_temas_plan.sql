DROP INDEX IF EXISTS uq_temas_plan_tema;


CREATE UNIQUE INDEX IF NOT EXISTS uq_temas_plan_tema 
ON temas_planes_estudio_customers_lecturas(planes_estudio_customer_lectura_id, lecturas_temas_id);