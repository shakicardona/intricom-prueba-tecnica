'use client';

import React, { useState } from 'react';
import { Flex, Button, Text, TextField } from '@radix-ui/themes';
import { clientSchema } from '@/lib/validations/schemas';
import { z } from 'zod';

interface ClientFormProps {
  initialData?: {
    name: string;
    address: string;
    phone: string;
  };
  onSubmit: (data: { name: string; address: string; phone: string }) => Promise<void>;
  onCancel: () => void;
}

export function ClientForm({ initialData, onSubmit, onCancel }: ClientFormProps) {
  const [name, setName] = useState(initialData?.name || '');
  const [address, setAddress] = useState(initialData?.address || '');
  const [phone, setPhone] = useState(initialData?.phone || '');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    setIsSubmitting(true);

    try {
      // Validar localmente con el esquema de Zod
      const validatedData = clientSchema.parse({ name, address, phone });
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
        {/* Campo Nombre */}
        <Flex direction="column" gap="1">
          <Text as="label" size="2" weight="bold">
            Nombre del Cliente
          </Text>
          <TextField.Root
            placeholder="Ej. Juan Pérez"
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
            Dirección
          </Text>
          <TextField.Root
            placeholder="Ej. Calle Mayor 123"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          />
          {errors.address && (
            <Text size="1" color="red">
              {errors.address}
            </Text>
          )}
        </Flex>

        {/* Campo Teléfono */}
        <Flex direction="column" gap="1">
          <Text as="label" size="2" weight="bold">
            Teléfono
          </Text>
          <TextField.Root
            placeholder="Ej. +34 600 000 000"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
          {errors.phone && (
            <Text size="1" color="red">
              {errors.phone}
            </Text>
          )}
        </Flex>

        {/* Botones de acción */}
        <Flex gap="3" mt="4" justify="end">
          <Button variant="soft" color="gray" type="button" onClick={onCancel}>
            Cancelar
          </Button>
          <Button type="submit" loading={isSubmitting}>
            {initialData ? 'Guardar Cambios' : 'Crear Cliente'}
          </Button>
        </Flex>
      </Flex>
    </form>
  );
}
