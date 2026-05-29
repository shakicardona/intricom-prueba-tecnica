import { NextResponse } from 'next/server';
import { repositoryFactory } from '@/lib/repositories/factory';
import { clientSchema } from '@/lib/validations/schemas';
import { ZodError } from 'zod';

/**
 * GET - Obtiene todos los clientes
 * @returns NextResponse
 */
export async function GET() {
    try {
        const clientRepo = repositoryFactory.getClientRepository();
        const clients = await clientRepo.getAll();
        return NextResponse.json(clients);
    } catch (error) {
        console.error('Error in GET /api/clients:', error);
        return NextResponse.json(
            { error: 'Error interno del servidor al obtener los clientes.' },
            { status: 500 }
        );
    }
}

/**
 * POST - Crea un nuevo cliente
 * @param request 
 * @returns NextResponse
 */
export async function POST(request: Request) {
    try {
        const body = await request.json();

        // Validar el cuerpo de la petición con el esquema Zod
        const validatedData = clientSchema.parse(body);

        const clientRepo = repositoryFactory.getClientRepository();

        // El id y la fecha de creación se generarán en la capa del repositorio
        const newClient = await clientRepo.create({
            id: 0,
            name: validatedData.name,
            address: validatedData.address,
            phone: validatedData.phone,
            createdDate: '',
        });

        return NextResponse.json(newClient, { status: 201 });
    } catch (error) {
        if (error instanceof ZodError) {
            return NextResponse.json(
                {
                    error: 'Datos de entrada inválidos.',
                    details: error.issues.map(e => ({ field: e.path.join('.'), message: e.message }))
                },
                { status: 400 }
            );
        }

        console.error('Error in POST /api/clients:', error);
        return NextResponse.json(
            { error: 'Error interno del servidor al crear el cliente.' },
            { status: 500 }
        );
    }
}
