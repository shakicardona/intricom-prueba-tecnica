import { NextResponse } from 'next/server';
import { repositoryFactory } from '@/lib/repositories/factory';
import { bookingSchema } from '@/lib/validations/schemas';
import { ZodError } from 'zod';

/**
 * GET - Obtiene todas las reservas (bookings)
 * @returns NextResponse
 */
export async function GET() {
  try {
    const bookingRepo = repositoryFactory.getBookingRepository();
    const bookings = await bookingRepo.getAll();
    return NextResponse.json(bookings);
  } catch (error) {
    console.error('Error in GET /api/bookings:', error);
    return NextResponse.json(
      { error: 'Error interno del servidor al obtener las reservas.' },
      { status: 500 }
    );
  }
}

/**
 * POST - Crea una nueva reserva (booking)
 * @param request 
 * @returns NextResponse
 */
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const validatedData = bookingSchema.parse(body);

    const bookingRepo = repositoryFactory.getBookingRepository();
    
    // Validar que el hotel y el cliente existan antes de crear la reserva (Regla de integridad)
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

    const newBooking = await bookingRepo.create({
      id: 0,
      hotelId: validatedData.hotelId,
      clientId: validatedData.clientId,
      name: validatedData.name,
      address: validatedData.address,
      createdDate: '',
    });

    return NextResponse.json(newBooking, { status: 201 });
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

    console.error('Error in POST /api/bookings:', error);
    return NextResponse.json(
      { error: 'Error interno del servidor al crear la reserva.' },
      { status: 500 }
    );
  }
}
