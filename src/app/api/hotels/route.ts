import { NextResponse } from 'next/server';
import { repositoryFactory } from '@/lib/repositories/factory';
import { hotelSchema } from '@/lib/validations/schemas';
import { ZodError } from 'zod';

/**
 * GET - Obtiene todos los hoteles
 * @returns NextResponse
 */
export async function GET() {
  try {
    const hotelRepo = repositoryFactory.getHotelRepository();
    const hotels = await hotelRepo.getAll();
    return NextResponse.json(hotels);
  } catch (error) {
    console.error('Error in GET /api/hotels:', error);
    return NextResponse.json(
      { error: 'Error interno del servidor al obtener los hoteles.' },
      { status: 500 }
    );
  }
}

/**
 * POST - Crea un nuevo hotel
 * @param request 
 * @returns NextResponse
 */
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const validatedData = hotelSchema.parse(body);

    const hotelRepo = repositoryFactory.getHotelRepository();
    const newHotel = await hotelRepo.create({
      id: 0,
      name: validatedData.name,
      address: validatedData.address,
      createdDate: '',
    });

    return NextResponse.json(newHotel, { status: 201 });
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

    console.error('Error in POST /api/hotels:', error);
    return NextResponse.json(
      { error: 'Error interno del servidor al crear el hotel.' },
      { status: 500 }
    );
  }
}
