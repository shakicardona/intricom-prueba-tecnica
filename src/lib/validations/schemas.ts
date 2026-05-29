/**
 * Este archivo contiene los esquemas de validación de datos utilizando la librería Zod.
 * 
 * El objetivo de usar Zod en esta arquitectura es:
 * 1. Garantizar la integridad de los datos (Type Safety) en tiempo de ejecución, previniendo
 *    que se guarden registros incompletos o inválidos tanto en los JSON de FileSystem como en la base de datos.
 * 2. Validar y filtrar los cuerpos de las peticiones HTTP entrantes (request payloads) en la API.
 * 3. Centralizar y automatizar los mensajes de error legibles por humanos, facilitando
 *    su visualización y renderizado dinámico en los formularios del frontend de React.
 */


import { z } from 'zod';

export const clientSchema = z.object({
    name: z.string().trim().min(1, 'El nombre es obligatorio'),
    address: z.string().trim().min(1, 'La dirección es obligatoria'),
    phone: z.string().trim().min(5, 'El teléfono debe tener al menos 5 caracteres'),
});

export const hotelSchema = z.object({
    name: z.string().trim().min(1, 'El nombre del hotel es obligatorio'),
    address: z.string().trim().min(1, 'La dirección del hotel es obligatoria'),
});

export const bookingSchema = z.object({
    hotelId: z.coerce.number({ message: 'El hotel seleccionado no es válido' })
        .int()
        .positive('Selecciona un hotel de la lista'),
    clientId: z.coerce.number({ message: 'El cliente seleccionado no es válido' })
        .int()
        .positive('Selecciona un cliente de la lista'),
    name: z.string().trim().min(1, 'El nombre para la reserva es obligatorio'),
    address: z.string().trim().min(1, 'La dirección de facturación es obligatoria'),
});
