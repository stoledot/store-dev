import type { APIRoute } from "astro";
import { env } from 'cloudflare:workers';
import { createPlanConTemas } from "../../../../features/lecturas/db";
import {type CustomerPlanLecturaTemaInput} from "../../../../features/lecturas/types";


export const POST: APIRoute = async ({ request }) => {
	let data: unknown;

	try {
		data = await request.json();
	} catch {
		return Response.json({ error: "El cuerpo debe contener JSON válido." }, { status: 400 });
	}

	if (!data || typeof data !== "object" || Array.isArray(data)) {
		return Response.json({ error: "Los datos del plan deben ser un objeto JSON." }, { status: 400 });
	}

	interface Plan {
		customer_id: number;
		school_lectura_id: number;
		name: string;
		description: string;
	}

	
    interface Data {
		plan: Plan,
        temas: CustomerPlanLecturaTemaInput[]
    }

	try {
		const { plan, temas } = data as Data;

		const success = await createPlanConTemas(
			env.DB, 
			Number(plan.customer_id), 
			Number(plan.school_lectura_id),
			String(plan.name), 
			String(plan.description), 
			temas);

		if (!success) {
			return Response.json({ error: "No se pudo crear el plan de lecturas." }, { status: 502 });
		}
		return Response.json({ success: true }, { status: 201 });
	} catch (error) {
		console.error("Error al conectar con Supabase:", error);
		return Response.json({ error: "No se pudo conectar con la base de datos." }, { status: 502 });
	}
};
