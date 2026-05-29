'use client';

import React, { useState } from 'react';
import { Flex, Button, Text, TextField } from '@radix-ui/themes';
import { hotelSchema } from '@/lib/validations/schemas';
import { z } from 'zod';

interface HotelFormProps {
  initialData?: {
    name: string;
    address: string;
  };
  onSubmit: (data: { name: string; address: string }) => Promise<void>;
  onCancel: () => void;
}

export function HotelForm({ initialData, onSubmit, onCancel }: HotelFormProps) {
  const [name, setName] = useState(initialData?.name || '');
  const [address, setAddress] = useState(initialData?.address || '');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    setIsSubmitting(true);

    try {
      // Validar localmente con el esquema de Zod
      const validatedData = hotelSchema.parse({ name, address });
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
        {/* Campo Nombre del Hotel */}
        <Flex direction="column" gap="1">
          <Text as="label" size="2" weight="bold">
            Nombre del Hotel
          </Text>
          <TextField.Root
            placeholder="Ej. Hotel Gran Vía"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          {errors.name && (
            <Text size="1" color="red">
              {errors.name}
            </Text>
          )}
        </Flex>

        {/* Campo Dirección */}
        <Flex direction="column" gap="1">
          <Text as="label" size="2" weight="bold">
            Dirección del Hotel
          </Text>
          <TextField.Root
            placeholder="Ej. Av. de la Constitución 45"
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
            {initialData ? 'Guardar Cambios' : 'Crear Hotel'}
          </Button>
        </Flex>
      </Flex>
    </form>
  );
}
