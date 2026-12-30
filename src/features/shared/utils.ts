import type {D1Database, D1PreparedStatement} from '@cloudflare/workers-types';

export async function batchStatements(db: D1Database, stmtsToBatch: D1PreparedStatement[]) 
: Promise<{ok: boolean; mensaje?:string; error?:string;}>
{
    try {
        const resultados = await db.batch(stmtsToBatch);

        // 1. Verificar que absolutamente todas las operaciones reporten success: true
        const todoExitoso = resultados.every((res) => res.success);

        if (!todoExitoso) {
            throw new Error("Al menos una operación del lote no reportó éxito.");
        }

        // Los anteriores corresponden a los UPSERT
        const procesados = resultados.length - 1;

        return {
            ok: true,
            mensaje: `Sincronización completa: ${procesados} registros procesados`,
        };

    } catch (error) {
        // Si algo falló (error de sintaxis, restricción UNIQUE rota, timeout, etc.),
        // D1 ya hizo rollback automático de todo el batch.
        console.error("Error sincronizando temas en D1:", error);
        return {
            ok: false,
            error: error instanceof Error ? error.message : "Error desconocido en D1",
        };
    }

}