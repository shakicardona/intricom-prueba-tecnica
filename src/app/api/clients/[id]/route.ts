import { NextResponse } from 'next/server';
import { repositoryFactory } from '@/lib/repositories/factory';
import { clientSchema } from '@/lib/validations/schemas';
import { ZodError } from 'zod';

/**
 * Actualiza un cliente por ID
 * @param request Objeto de solicitud HTTP
 * @param param1 Parámetros de la ruta
 * @returns Objeto JSON con el cliente actualizado o error
 */
export async function PUT(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const clientId = Number(id);

        if (isNaN(clientId)) {
            return NextResponse.json(
                { error: 'El ID proporcionado no es válido.' },
                { status: 400 }
            );
        }

        const body = await request.json();

        // Validar el payload con Zod
        const validatedData = clientSchema.parse(body);

        const clientRepo = repositoryFactory.getClientRepository();

        // Comprobar la existencia del registro antes de intentar actualizar
        const existingClient = await clientRepo.getById(clientId);
        if (!existingClient) {
            return NextResponse.json(
                { error: 'Cliente no encontrado.' },
                { status: 404 }
            );
        }

        // Actualizar manteniendo el ID y la fecha de creación original intactos
        const updatedClient = await clientRepo.update(clientId, {
            id: clientId,
            name: validatedData.name,
            address: validatedData.address,
            phone: validatedData.phone,
            createdDate: existingClient.createdDate,
        });

        return NextResponse.json(updatedClient);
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

        console.error('Error in PUT /api/clients/[id]:', error);
        return NextResponse.json(
            { error: 'Error interno del servidor al actualizar el cliente.' },
            { status: 500 }
        );
    }
}

/**
 * Elimina un cliente por ID
 * @param request Objeto de solicitud HTTP
 * @param param1 Parámetros de la ruta
 * @returns Objeto JSON con el cliente eliminado o error
 */
export async function DELETE(
    _request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const clientId = Number(id);

        if (isNaN(clientId)) {
            return NextResponse.json(
                { error: 'El ID proporcionado no es válido.' },
                { status: 400 }
            );
        }

        const clientRepo = repositoryFactory.getClientRepository();
        const success = await clientRepo.delete(clientId);

        if (!success) {
            return NextResponse.json(
                { error: 'Cliente no encontrado.' },
                { status: 404 }
            );
        }

        return NextResponse.json({ message: 'Cliente eliminado correctamente.' });
    } catch (error) {
        console.error('Error in DELETE /api/clients/[id]:', error);
        return NextResponse.json(
            { error: 'Error interno del servidor al eliminar el cliente.' },
            { status: 500 }
        );
    }
}
