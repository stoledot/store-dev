import { parsearXML, type NodoXML } from '../xml/xmlParser';
import { insertOrUpdateTema } from './db';
import { type LecturaTemaInput } from './types';


function obtenerTemas
(
    idLectura: number, 
    nodo: NodoXML, 
    nameParents: string = "", 
    sync_id: string = "",
    listaTemas: LecturaTemaInput[] = []
) : LecturaTemaInput[]
{

    if(nodo.tipo === "elemento")
    {
        const atr = nodo.atributos;
        const name = atr["data-title"] ?? atr["id"] ?? nodo.etiqueta;
        nameParents += " -> " + name;

        const esTema = atr["class"]?.split(" ").includes("tema") ?? false;

        if(esTema)
        {
            const idHtml = atr["id"];     

            const temaLectura : LecturaTemaInput = 
            {
                school_lectura_id: idLectura,
                html_id: idHtml,
                name: name,
                full_name: nameParents,
                orden: listaTemas.length + 1,
                sync_id: sync_id,
                status: "active"
            };

            
            listaTemas.push(temaLectura);   
        }


        nodo.hijos.forEach( (h) => { obtenerTemas(idLectura, h, nameParents, sync_id, listaTemas)});   
    }

    return listaTemas;
}

export async function actualizarTemas(db: D1Database, idLectura: number, contentXml: string) : 
Promise<{ok: boolean, mensaje?: string, error?: string}>
{
    const nodo = parsearXML(contentXml);
    const syncId = crypto.randomUUID();
    const temasLecturas = await obtenerTemas(idLectura, nodo, undefined, syncId, undefined);
    

    const stmt = db.prepare(`
        INSERT INTO lecturas_temas_ids 
            (school_lectura_id, html_id, name, full_name, orden, sync_id) 
        VALUES (?, ?, ?, ?, ?, ?) 
        ON CONFLICT (school_lectura_id, html_id) DO UPDATE SET
            name = excluded.name,
            full_name = excluded.full_name,
            orden = excluded.orden,
            sync_id = excluded.sync_id,
            status = 'active'
        `);
    const operaciones = temasLecturas.map((reg) => 
    {
        return stmt.bind(reg.school_lectura_id, reg.html_id, reg.name, reg.full_name, reg.orden, reg.sync_id)
    });

    const deleteStmt = db.prepare(`
        UPDATE lecturas_temas_ids
        SET status = 'deleted'
        WHERE school_lectura_id = ? AND sync_id IS NOT ?
        `).bind(idLectura, syncId);
    
    operaciones.push(deleteStmt);

    try {
        const resultados = await db.batch(operaciones);

        // 1. Verificar que absolutamente todas las operaciones reporten success: true
        const todoExitoso = resultados.every((res) => res.success);

        if (!todoExitoso) {
            throw new Error("Al menos una operación del lote no reportó éxito.");
        }

        // 2. (Opcional) Obtener métricas útiles:
        // El último elemento del arreglo corresponde a tu `deleteStmt`
        const resultadoDelete = resultados[resultados.length - 1];
        const eliminados = resultadoDelete?.meta.changes ?? 0;

        // Los anteriores corresponden a los UPSERT
        const procesados = resultados.length - 1;

        return {
            ok: true,
            mensaje: `Sincronización completa: ${procesados} temas procesados, ${eliminados} eliminados.`,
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
