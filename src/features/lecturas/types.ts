export type Lectura = {
    id: number;
    title: string;
    id_from_xml: string;
    content_xml: string;
    content_html: string;
    created_at: string;
    updated_at: string;
    image_url: string;
    type: string;
    description: string;
};

export interface XmlLLectura {
    id?: string;
    title: string;
    summary: string;
    author: string;
    date: string;
    number?: string;
    volume?: string;
    image_url?: string;
    type?: string;
    html: string;
    description?: string;
}

export type LecturaTemaInput = {
    school_lectura_id: number;
    html_id: string;
    name: string;
    full_name: string;
    orden: number;
    status: string;
    sync_id: string;
}

export type LecturaTema = 
{
    id: number;
    school_lectura_id: number;
    html_id: string;
    name: string;
    full_name: string;
    orden: number;
    status: string;
}

export type CustomerPlanLecturaTemaInput = 
{
    id: number;
    planes_estudio_customer_lectura_id: number;
    is_completed: boolean;
    lecturas_temas_id: number;
}

export type PlanEstudioInput = 
{
    id: number;
    name: string;
    description: string;
    customer_id: number;
    school_lectura_id: number;
}

export type TemasCustomerPlanLectura = 
{
    id: number;
    planes_estudio_customer_lectura_id: number;
    is_completed: boolean;
    created_at: Date;
    updated_at: Date;
    lecturas_temas_id: number;
    school_lectura_id: number;
    html_id: string;
    name: string;
    full_name: string;
    orden: number;
    status: string;

}

export type PlanLectura2 = 
{
    id: number;
    name: string;
    description: string;
    customer_id: number;
    school_lectura_id: number;
    created_at: Date;
    updated_at: Date;
    temas: TemasCustomerPlanLectura[]
}