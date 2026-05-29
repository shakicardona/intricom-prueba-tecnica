'use client';

import React from 'react';
import { Table, Button, Flex, Heading, Text, Card } from '@radix-ui/themes';

interface Hotel {
  id: number;
  name: string;
  address: string;
}

interface TabHotelsProps {
  hotels: Hotel[];
  isLoading: boolean;
  onAddClick: () => void;
  onEditClick: (hotel: Hotel) => void;
  onDeleteClick: (id: number) => void;
}

export function TabHotels({
  hotels,
  isLoading,
  onAddClick,
  onEditClick,
  onDeleteClick,
}: TabHotelsProps) {
  return (
    <Flex direction="column" gap="4">
      <Flex justify="between" align="center">
        <Flex direction="column">
          <Heading size="4">Hoteles</Heading>
          <Text size="2" color="gray">
            Administra los establecimientos hoteleros disponibles en el sistema.
          </Text>
        </Flex>
        <Button onClick={onAddClick}>
          {/* Icono de añadir */}
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '4px' }}>
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Registrar Hotel
        </Button>
      </Flex>

      {isLoading ? (
        <Card style={{ padding: '40px', textAlign: 'center' }}>
          <Text size="2" color="gray">Cargando hoteles...</Text>
        </Card>
      ) : hotels.length === 0 ? (
        <Card style={{ padding: '60px', textAlign: 'center', border: '1px dashed var(--gray-5)' }}>
          <Flex direction="column" align="center" gap="3">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--gray-8)' }}>
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              <polyline points="9 22 9 12 15 12 15 22" />
            </svg>
            <Flex direction="column" gap="1">
              <Text weight="bold" size="3">No hay hoteles registrados</Text>
              <Text size="2" color="gray">Registra tu primer hotel para empezar a crear reservas.</Text>
            </Flex>
            <Button variant="soft" onClick={onAddClick} mt="2">
              Registrar Hotel
            </Button>
          </Flex>
        </Card>
      ) : (
        <Card style={{ padding: '0', overflow: 'hidden' }}>
          <Table.Root variant="surface">
            <Table.Header>
              <Table.Row>
                <Table.ColumnHeaderCell>ID</Table.ColumnHeaderCell>
                <Table.ColumnHeaderCell>Nombre</Table.ColumnHeaderCell>
                <Table.ColumnHeaderCell>Dirección</Table.ColumnHeaderCell>
                <Table.ColumnHeaderCell style={{ width: '120px', textAlign: 'right' }}>Acciones</Table.ColumnHeaderCell>
              </Table.Row>
            </Table.Header>
            <Table.Body>
              {hotels.map((hotel) => (
                <Table.Row key={hotel.id}>
                  <Table.RowHeaderCell>{hotel.id}</Table.RowHeaderCell>
                  <Table.Cell>{hotel.name}</Table.Cell>
                  <Table.Cell>{hotel.address}</Table.Cell>
                  <Table.Cell style={{ textAlign: 'right' }}>
                    <Flex gap="2" justify="end">
                      <Button
                        size="1"
                        variant="ghost"
                        onClick={() => onEditClick(hotel)}
                      >
                        Editar
                      </Button>
                      <Button
                        size="1"
                        variant="ghost"
                        color="red"
                        onClick={() => onDeleteClick(hotel.id)}
                      >
                        Eliminar
                      </Button>
                    </Flex>
                  </Table.Cell>
                </Table.Row>
              ))}
            </Table.Body>
          </Table.Root>
        </Card>
      )}
    </Flex>
  );
}
