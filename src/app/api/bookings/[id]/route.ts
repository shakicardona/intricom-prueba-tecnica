import { NextResponse } from 'next/server';
import { repositoryFactory } from '@/lib/repositories/factory';
import { bookingSchema } from '@/lib/validations/schemas';
import { ZodError } from 'zod';

/**
 * PUT - Actualiza una reserva por ID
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
    const bookingId = Number(id);

    if (isNaN(bookingId)) {
      return NextResponse.json(
        { error: 'El ID proporcionado no es válido.' },
        { status: 400 }
      );
    }

    const body = await request.json();
    const validatedData = bookingSchema.parse(body);

    const bookingRepo = repositoryFactory.getBookingRepository();
    const existingBooking = await bookingRepo.getById(bookingId);
    if (!existingBooking) {
      return NextResponse.json(
        { error: 'Reserva no encontrada.' },
        { status: 404 }
      );
    }

    // Validar que el hotel y el cliente seleccionados existan (Regla de integridad referencial)
    const hotelRepo = repositoryFactory.getHotelRepository();
    const clientRepo = repositoryFactory.getClientRepository();

    const [hotelExists, clientExists] = await Promise.all([
      hotelRepo.getById(validatedData.hotelId),
      clientRepo.getById(validatedData.clientId)
    ]);

    if (!hotelExists) {
      return NextResponse.json(
        { error: 'El hotel seleccionado no existe.' },
        { status: 400 }
      );
    }
    if (!clientExists) {
      return NextResponse.json(
        { error: 'El cliente seleccionado no existe.' },
        { status: 400 }
      );
    }

    const updatedBooking = await bookingRepo.update(bookingId, {
      id: bookingId,
      hotelId: validatedData.hotelId,
      clientId: validatedData.clientId,
      name: validatedData.name,
      address: validatedData.address,
      createdDate: existingBooking.createdDate,
    });

    return NextResponse.json(updatedBooking);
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

    console.error('Error in PUT /api/bookings/[id]:', error);
    return NextResponse.json(
      { error: 'Error interno del servidor al actualizar la reserva.' },
      { status: 500 }
    );
  }
}

/**
 * DELETE - Elimina una reserva por ID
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
    const bookingId = Number(id);

    if (isNaN(bookingId)) {
      return NextResponse.json(
        { error: 'El ID proporcionado no es válido.' },
        { status: 400 }
      );
    }

    const bookingRepo = repositoryFactory.getBookingRepository();
    const success = await bookingRepo.delete(bookingId);

    if (!success) {
      return NextResponse.json(
        { error: 'Reserva no encontrada.' },
        { status: 404 }
      );
    }

    return NextResponse.json({ message: 'Reserva eliminada correctamente.' });
  } catch (error) {
    console.error('Error in DELETE /api/bookings/[id]:', error);
    return NextResponse.json(
      { error: 'Error interno del servidor al eliminar la reserva.' },
      { status: 500 }
    );
  }
}
