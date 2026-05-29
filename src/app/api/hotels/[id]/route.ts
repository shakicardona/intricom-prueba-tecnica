import { NextResponse } from 'next/server';
import { repositoryFactory } from '@/lib/repositories/factory';
import { hotelSchema } from '@/lib/validations/schemas';
import { ZodError } from 'zod';

/**
 * PUT - Actualiza un hotel por ID
 * @param request 
 * @param param1 
 * @returns NextResponse
 */
export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const hotelId = Number(id);

    if (isNaN(hotelId)) {
      return NextResponse.json(
        { error: 'El ID proporcionado no es válido.' },
        { status: 400 }
      );
    }

    const body = await request.json();
    const validatedData = hotelSchema.parse(body);

    const hotelRepo = repositoryFactory.getHotelRepository();
    const existingHotel = await hotelRepo.getById(hotelId);
    if (!existingHotel) {
      return NextResponse.json(
        { error: 'Hotel no encontrado.' },
        { status: 404 }
      );
    }

    const updatedHotel = await hotelRepo.update(hotelId, {
      id: hotelId,
      name: validatedData.name,
      address: validatedData.address,
      createdDate: existingHotel.createdDate,
    });

    return NextResponse.json(updatedHotel);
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

    console.error('Error in PUT /api/hotels/[id]:', error);
    return NextResponse.json(
      { error: 'Error interno del servidor al actualizar el hotel.' },
      { status: 500 }
    );
  }
}

/**
 * DELETE - Elimina un hotel por ID
 * @param _request 
 * @param param1 
 * @returns NextResponse
 */
export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const hotelId = Number(id);

    if (isNaN(hotelId)) {
      return NextResponse.json(
        { error: 'El ID proporcionado no es válido.' },
        { status: 400 }
      );
    }

    const hotelRepo = repositoryFactory.getHotelRepository();
    const success = await hotelRepo.delete(hotelId);

    if (!success) {
      return NextResponse.json(
        { error: 'Hotel no encontrado.' },
        { status: 404 }
      );
    }

    return NextResponse.json({ message: 'Hotel eliminado correctamente.' });
  } catch (error) {
    console.error('Error in DELETE /api/hotels/[id]:', error);
    return NextResponse.json(
      { error: 'Error interno del servidor al eliminar el hotel.' },
      { status: 500 }
    );
  }
}
