'use client';

import React, { useState } from 'react';
import { Flex, Button, Text, TextField, Select } from '@radix-ui/themes';
import { bookingSchema } from '@/lib/validations/schemas';
import { z } from 'zod';

interface BookingFormProps {
  clients: Array<{ id: number; name: string }>;
  hotels: Array<{ id: number; name: string }>;
  initialData?: {
    name: string;
    address: string;
    clientId: number;
    hotelId: number;
  };
  onSubmit: (data: { name: string; address: string; clientId: number; hotelId: number }) => Promise<void>;
  onCancel: () => void;
}

export function BookingForm({
  clients,
  hotels,
  initialData,
  onSubmit,
  onCancel,
}: BookingFormProps) {
  const [name, setName] = useState(initialData?.name || '');
  const [address, setAddress] = useState(initialData?.address || '');
  const [clientId, setClientId] = useState<string>(initialData?.clientId?.toString() || '');
  const [hotelId, setHotelId] = useState<string>(initialData?.hotelId?.toString() || '');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    setIsSubmitting(true);

    try {
      // Validar localmente con el esquema de Zod
      const parsedClientId = clientId ? parseInt(clientId, 10) : 0;
      const parsedHotelId = hotelId ? parseInt(hotelId, 10) : 0;

      const validatedData = bookingSchema.parse({
        name,
        address,
        clientId: parsedClientId,
        hotelId: parsedHotelId,
      });

      await onSubmit(validatedData);
    } catch (err) {
      if (err instanceof z.ZodError) {
        const fieldErrors: Record<string, string> = {};
        err.issues.forEach((issue) => {
          if (issue.path[0]) {
            fieldErrors[issue.path[0].toString()] = issue.message;
          }
        });
        setErrors(fieldErrors);
      } else {
        console.error(err);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <Flex direction="column" gap="4">
        {/* Campo Nombre de Reserva */}
        <Flex direction="column" gap="1">
          <Text as="label" size="2" weight="bold">
            Nombre de la Reserva
          </Text>
          <TextField.Root
            placeholder="Ej. Reserva Familiar Pérez"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          {errors.name && (
            <Text size="1" color="red">
              {errors.name}
            </Text>
          )}
        </Flex>

        {/* Selección de Cliente */}
        <Flex direction="column" gap="1">
          <Text as="label" size="2" weight="bold">
            Cliente
          </Text>
          <Select.Root value={clientId} onValueChange={setClientId}>
            <Select.Trigger placeholder="Selecciona un cliente..." style={{ width: '100%' }} />
            <Select.Content>
              {clients.length === 0 ? (
                <Select.Item value="0" disabled>
                  No hay clientes registrados
                </Select.Item>
              ) : (
                clients.map((c) => (
                  <Select.Item key={c.id} value={c.id.toString()}>
                    {c.name}
                  </Select.Item>
                ))
              )}
            </Select.Content>
          </Select.Root>
          {errors.clientId && (
            <Text size="1" color="red">
              {errors.clientId}
            </Text>
          )}
        </Flex>

        {/* Selección de Hotel */}
        <Flex direction="column" gap="1">
          <Text as="label" size="2" weight="bold">
            Hotel
          </Text>
          <Select.Root value={hotelId} onValueChange={setHotelId}>
            <Select.Trigger placeholder="Selecciona un hotel..." style={{ width: '100%' }} />
            <Select.Content>
              {hotels.length === 0 ? (
                <Select.Item value="0" disabled>
                  No hay hoteles registrados
                </Select.Item>
              ) : (
                hotels.map((h) => (
                  <Select.Item key={h.id} value={h.id.toString()}>
                    {h.name}
                  </Select.Item>
                ))
              )}
            </Select.Content>
          </Select.Root>
          {errors.hotelId && (
            <Text size="1" color="red">
              {errors.hotelId}
            </Text>
          )}
        </Flex>

        {/* Campo Dirección de Facturación */}
        <Flex direction="column" gap="1">
          <Text as="label" size="2" weight="bold">
            Dirección de Facturación
          </Text>
          <TextField.Root
            placeholder="Ej. Calle de la Factura 12"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          />
          {errors.address && (
            <Text size="1" color="red">
              {errors.address}
            </Text>
          )}
        </Flex>

        {/* Botones de acción */}
        <Flex gap="3" mt="4" justify="end">
          <Button variant="soft" color="gray" type="button" onClick={onCancel}>
            Cancelar
          </Button>
          <Button type="submit" loading={isSubmitting}>
            {initialData ? 'Guardar Cambios' : 'Crear Reserva'}
          </Button>
        </Flex>
      </Flex>
    </form>
  );
}
