'use client';

import React from 'react';
import { Table, Button, Flex, Heading, Text, Card } from '@radix-ui/themes';

interface Booking {
  id: number;
  clientId: number;
  hotelId: number;
  name: string;
  address: string;
  createdDate: string;
}

interface Client {
  id: number;
  name: string;
}

interface Hotel {
  id: number;
  name: string;
}

interface TabBookingsProps {
  bookings: Booking[];
  clients: Client[];
  hotels: Hotel[];
  isLoading: boolean;
  onAddClick: () => void;
  onEditClick: (booking: Booking) => void;
  onDeleteClick: (id: number) => void;
}

export function TabBookings({
  bookings,
  clients,
  hotels,
  isLoading,
  onAddClick,
  onEditClick,
  onDeleteClick,
}: TabBookingsProps) {
  // Helper para buscar el nombre del cliente
  const getClientName = (clientId: number) => {
    const client = clients.find((c) => c.id === clientId);
    return client ? client.name : `Cliente #${clientId}`;
  };

  // Helper para buscar el nombre del hotel
  const getHotelName = (hotelId: number) => {
    const hotel = hotels.find((h) => h.id === hotelId);
    return hotel ? hotel.name : `Hotel #${hotelId}`;
  };

  // Helper para formatear la fecha
  const formatDate = (dateString: string) => {
    if (!dateString) return '-';
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('es-ES', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return dateString;
    }
  };

  return (
    <Flex direction="column" gap="4">
      <Flex justify="between" align="center">
        <Flex direction="column">
          <Heading size="4">Reservas</Heading>
          <Text size="2" color="gray">
            Administra las reservas de hotel realizadas por los huéspedes.
          </Text>
        </Flex>
        <Button onClick={onAddClick}>
          {/* Icono de añadir */}
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '4px' }}>
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Nueva Reserva
        </Button>
      </Flex>

      {isLoading ? (
        <Card style={{ padding: '40px', textAlign: 'center' }}>
          <Text size="2" color="gray">Cargando reservas...</Text>
        </Card>
      ) : bookings.length === 0 ? (
        <Card style={{ padding: '60px', textAlign: 'center', border: '1px dashed var(--gray-5)' }}>
          <Flex direction="column" align="center" gap="3">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--gray-8)' }}>
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
            <Flex direction="column" gap="1">
              <Text weight="bold" size="3">No hay reservas registradas</Text>
              <Text size="2" color="gray">Registra tu primera reserva asociando un cliente y un hotel.</Text>
            </Flex>
            <Button variant="soft" onClick={onAddClick} mt="2">
              Nueva Reserva
            </Button>
          </Flex>
        </Card>
      ) : (
        <Card style={{ padding: '0', overflow: 'hidden' }}>
          <Table.Root variant="surface">
            <Table.Header>
              <Table.Row>
                <Table.ColumnHeaderCell>ID</Table.ColumnHeaderCell>
                <Table.ColumnHeaderCell>Reserva</Table.ColumnHeaderCell>
                <Table.ColumnHeaderCell>Cliente</Table.ColumnHeaderCell>
                <Table.ColumnHeaderCell>Hotel</Table.ColumnHeaderCell>
                <Table.ColumnHeaderCell>Facturación</Table.ColumnHeaderCell>
                <Table.ColumnHeaderCell>Fecha</Table.ColumnHeaderCell>
                <Table.ColumnHeaderCell style={{ width: '120px', textAlign: 'right' }}>Acciones</Table.ColumnHeaderCell>
              </Table.Row>
            </Table.Header>
            <Table.Body>
              {bookings.map((booking) => (
                <Table.Row key={booking.id}>
                  <Table.RowHeaderCell>{booking.id}</Table.RowHeaderCell>
                  <Table.Cell>
                    <Text weight="medium">{booking.name}</Text>
                  </Table.Cell>
                  <Table.Cell>{getClientName(booking.clientId)}</Table.Cell>
                  <Table.Cell>{getHotelName(booking.hotelId)}</Table.Cell>
                  <Table.Cell>{booking.address}</Table.Cell>
                  <Table.Cell>
                    <Text size="1" color="gray">
                      {formatDate(booking.createdDate)}
                    </Text>
                  </Table.Cell>
                  <Table.Cell style={{ textAlign: 'right' }}>
                    <Flex gap="2" justify="end">
                      <Button
                        size="1"
                        variant="ghost"
                        onClick={() => onEditClick(booking)}
                      >
                        Editar
                      </Button>
                      <Button
                        size="1"
                        variant="ghost"
                        color="red"
                        onClick={() => onDeleteClick(booking.id)}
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
