'use client';

import React from 'react';
import { Table, Button, Flex, Heading, Text, Card } from '@radix-ui/themes';

interface Client {
  id: number;
  name: string;
  address: string;
  phone: string;
}

interface TabClientsProps {
  clients: Client[];
  isLoading: boolean;
  onAddClick: () => void;
  onEditClick: (client: Client) => void;
  onDeleteClick: (id: number) => void;
}

export function TabClients({
  clients,
  isLoading,
  onAddClick,
  onEditClick,
  onDeleteClick,
}: TabClientsProps) {
  return (
    <Flex direction="column" gap="4">
      <Flex justify="between" align="center">
        <Flex direction="column">
          <Heading size="4">Clientes</Heading>
          <Text size="2" color="gray">
            Administra los datos de contacto y facturación de los huéspedes.
          </Text>
        </Flex>
        <Button onClick={onAddClick}>
          {/* Icono de añadir */}
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '4px' }}>
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Registrar Cliente
        </Button>
      </Flex>

      {isLoading ? (
        <Card style={{ padding: '40px', textAlign: 'center' }}>
          <Text size="2" color="gray">Cargando clientes...</Text>
        </Card>
      ) : clients.length === 0 ? (
        <Card style={{ padding: '60px', textAlign: 'center', border: '1px dashed var(--gray-5)' }}>
          <Flex direction="column" align="center" gap="3">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--gray-8)' }}>
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
            <Flex direction="column" gap="1">
              <Text weight="bold" size="3">No hay clientes registrados</Text>
              <Text size="2" color="gray">Registra tu primer cliente para poder gestionar sus reservas.</Text>
            </Flex>
            <Button variant="soft" onClick={onAddClick} mt="2">
              Registrar Cliente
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
                <Table.ColumnHeaderCell>Teléfono</Table.ColumnHeaderCell>
                <Table.ColumnHeaderCell style={{ width: '120px', textAlign: 'right' }}>Acciones</Table.ColumnHeaderCell>
              </Table.Row>
            </Table.Header>
            <Table.Body>
              {clients.map((client) => (
                <Table.Row key={client.id}>
                  <Table.RowHeaderCell>{client.id}</Table.RowHeaderCell>
                  <Table.Cell>{client.name}</Table.Cell>
                  <Table.Cell>{client.address}</Table.Cell>
                  <Table.Cell>{client.phone}</Table.Cell>
                  <Table.Cell style={{ textAlign: 'right' }}>
                    <Flex gap="2" justify="end">
                      <Button
                        size="1"
                        variant="ghost"
                        onClick={() => onEditClick(client)}
                      >
                        Editar
                      </Button>
                      <Button
                        size="1"
                        variant="ghost"
                        color="red"
                        onClick={() => onDeleteClick(client.id)}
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
