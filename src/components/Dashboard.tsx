'use client';

import React, { useState, useEffect } from 'react';
import { Container, Flex, Heading, Text, Tabs, Badge, Card, Box } from '@radix-ui/themes';
import { toast } from 'sonner';

// Import views
import { TabClients } from './TabClients';
import { TabHotels } from './TabHotels';
import { TabBookings } from './TabBookings';

// Import modal and forms
import { EntityModal } from './EntityModal';
import { ClientForm } from './forms/ClientForm';
import { HotelForm } from './forms/HotelForm';
import { BookingForm } from './forms/BookingForm';

export function Dashboard() {
  // App Config
  const [config, setConfig] = useState<{ dataType: 'FS' | 'DB'; fsFolder: string } | null>(null);

  // Active Tab
  const [activeTab, setActiveTab] = useState<string>('bookings');

  // Entities Data
  const [clients, setClients] = useState<any[]>([]);
  const [hotels, setHotels] = useState<any[]>([]);
  const [bookings, setBookings] = useState<any[]>([]);

  // Loading States
  const [loadingConfig, setLoadingConfig] = useState(true);
  const [loadingClients, setLoadingClients] = useState(false);
  const [loadingHotels, setLoadingHotels] = useState(false);
  const [loadingBookings, setLoadingBookings] = useState(false);

  // Modal State
  const [modal, setModal] = useState<{
    isOpen: boolean;
    type: 'client' | 'hotel' | 'booking' | null;
    mode: 'create' | 'edit';
    entityData: any;
  }>({
    isOpen: false,
    type: null,
    mode: 'create',
    entityData: null,
  });

  // Fetch Config
  const fetchConfig = async () => {
    try {
      const res = await fetch('/api/config');
      if (res.ok) {
        const data = await res.json();
        setConfig(data);
      }
    } catch (error) {
      console.error('Error fetching config:', error);
    } finally {
      setLoadingConfig(false);
    }
  };

  // Fetch Clients
  const fetchClients = async () => {
    setLoadingClients(true);
    try {
      const res = await fetch('/api/clients');
      if (res.ok) {
        const data = await res.json();
        setClients(data);
      } else {
        toast.error('Error al cargar la lista de clientes.');
      }
    } catch (error) {
      console.error(error);
      toast.error('Error de red al cargar clientes.');
    } finally {
      setLoadingClients(false);
    }
  };

  // Fetch Hotels
  const fetchHotels = async () => {
    setLoadingHotels(true);
    try {
      const res = await fetch('/api/hotels');
      if (res.ok) {
        const data = await res.json();
        setHotels(data);
      } else {
        toast.error('Error al cargar la lista de hoteles.');
      }
    } catch (error) {
      console.error(error);
      toast.error('Error de red al cargar hoteles.');
    } finally {
      setLoadingHotels(false);
    }
  };

  // Fetch Bookings
  const fetchBookings = async () => {
    setLoadingBookings(true);
    try {
      const res = await fetch('/api/bookings');
      if (res.ok) {
        const data = await res.json();
        setBookings(data);
      } else {
        toast.error('Error al cargar la lista de reservas.');
      }
    } catch (error) {
      console.error(error);
      toast.error('Error de red al cargar reservas.');
    } finally {
      setLoadingBookings(false);
    }
  };

  // Initial loads
  useEffect(() => {
    fetchConfig();
    fetchClients();
    fetchHotels();
    fetchBookings();
  }, []);

  // Sync data depending on active tab
  const handleTabChange = (value: string) => {
    setActiveTab(value);
    if (value === 'clients') fetchClients();
    if (value === 'hotels') fetchHotels();
    if (value === 'bookings') {
      fetchBookings();
      fetchClients();
      fetchHotels();
    }
  };

  // Open creation modal
  const handleAddClick = (type: 'client' | 'hotel' | 'booking') => {
    setModal({
      isOpen: true,
      type,
      mode: 'create',
      entityData: null,
    });
  };

  // Open edit modal
  const handleEditClick = (type: 'client' | 'hotel' | 'booking', data: any) => {
    setModal({
      isOpen: true,
      type,
      mode: 'edit',
      entityData: data,
    });
  };

  // Close modal helper
  const closeModal = () => {
    setModal({ isOpen: false, type: null, mode: 'create', entityData: null });
  };

  // Handle Form Submission (Create or Edit)
  const handleFormSubmit = async (formData: any) => {
    const { type, mode, entityData } = modal;
    const url = `/api/${type}s` + (mode === 'edit' ? `/${entityData.id}` : '');
    const method = mode === 'edit' ? 'PUT' : 'POST';

    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const result = await res.json();

      if (!res.ok) {
        toast.error(result.error || 'Ocurrió un error al guardar los datos.');
        return;
      }

      toast.success(
        mode === 'edit'
          ? 'Registro actualizado con éxito.'
          : 'Registro creado correctamente.'
      );

      // Refresh list
      if (type === 'client') fetchClients();
      if (type === 'hotel') fetchHotels();
      if (type === 'booking') fetchBookings();

      closeModal();
    } catch (error) {
      console.error(error);
      toast.error('Error de red al guardar los cambios.');
    }
  };

  // Handle Delete Operation
  const handleDeleteClick = async (type: 'client' | 'hotel' | 'booking', id: number) => {
    const confirmDelete = window.confirm(
      '¿Estás seguro de que deseas eliminar este registro? Esta acción no se puede deshacer.'
    );

    if (!confirmDelete) return;

    try {
      const res = await fetch(`/api/${type}s/${id}`, { method: 'DELETE' });
      const result = await res.json();

      if (!res.ok) {
        toast.error(result.error || 'No se pudo eliminar el registro.');
        return;
      }

      toast.success('Registro eliminado correctamente.');

      // Refresh list
      if (type === 'client') {
        fetchClients();
        fetchBookings(); // Relational cascading safety
      }
      if (type === 'hotel') {
        fetchHotels();
        fetchBookings(); // Relational cascading safety
      }
      if (type === 'booking') {
        fetchBookings();
      }
    } catch (error) {
      console.error(error);
      toast.error('Error de red al eliminar el registro.');
    }
  };

  // Get modal title
  const getModalTitle = () => {
    const { type, mode } = modal;
    const action = mode === 'create' ? 'Registrar' : 'Editar';
    if (type === 'client') return `${action} Cliente`;
    if (type === 'hotel') return `${action} Hotel`;
    if (type === 'booking') return `${action} Reserva`;
    return '';
  };

  return (
    <Container size="4" p="4" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Header section with database connection details */}
      <Card mb="5" style={{ background: 'rgba(255, 255, 255, 0.03)', backdropFilter: 'blur(10px)' }}>
        <Flex justify="between" align="center" wrap="wrap" gap="3">
          <Flex direction="column" gap="1">
            <Heading size="6">Hotel Booking Administration</Heading>
            <Text size="2" color="gray">
              Reto Técnico - Desacoplamiento Arquitectural (Clean Architecture)
            </Text>
          </Flex>

          <Flex align="center" gap="2">
            <Text size="2" weight="bold">Persistencia activa:</Text>
            {loadingConfig ? (
              <Badge color="gray">Cargando...</Badge>
            ) : config?.dataType === 'DB' ? (
              <Badge color="violet" size="2" variant="solid">
                SQLite Database (Prisma)
              </Badge>
            ) : (
              <Badge color="orange" size="2" variant="solid">
                FileSystem JSON ({config?.fsFolder})
              </Badge>
            )}
          </Flex>
        </Flex>
      </Card>

      {/* Tabs list navigation */}
      <Tabs.Root value={activeTab} onValueChange={handleTabChange}>
        <Tabs.List size="2" mb="4">
          <Tabs.Trigger value="bookings">Reservas</Tabs.Trigger>
          <Tabs.Trigger value="clients">Clientes</Tabs.Trigger>
          <Tabs.Trigger value="hotels">Hoteles</Tabs.Trigger>
        </Tabs.List>

        <Box pt="2">
          <Tabs.Content value="bookings">
            <TabBookings
              bookings={bookings}
              clients={clients}
              hotels={hotels}
              isLoading={loadingBookings}
              onAddClick={() => handleAddClick('booking')}
              onEditClick={(data) => handleEditClick('booking', data)}
              onDeleteClick={(id) => handleDeleteClick('booking', id)}
            />
          </Tabs.Content>

          <Tabs.Content value="clients">
            <TabClients
              clients={clients}
              isLoading={loadingClients}
              onAddClick={() => handleAddClick('client')}
              onEditClick={(data) => handleEditClick('client', data)}
              onDeleteClick={(id) => handleDeleteClick('client', id)}
            />
          </Tabs.Content>

          <Tabs.Content value="hotels">
            <TabHotels
              hotels={hotels}
              isLoading={loadingHotels}
              onAddClick={() => handleAddClick('hotel')}
              onEditClick={(data) => handleEditClick('hotel', data)}
              onDeleteClick={(id) => handleDeleteClick('hotel', id)}
            />
          </Tabs.Content>
        </Box>
      </Tabs.Root>

      {/* Reusable Form Modal */}
      <EntityModal
        isOpen={modal.isOpen}
        onOpenChange={(open) => {
          if (!open) closeModal();
        }}
        title={getModalTitle()}
      >
        {modal.type === 'client' && (
          <ClientForm
            initialData={modal.entityData}
            onSubmit={handleFormSubmit}
            onCancel={closeModal}
          />
        )}

        {modal.type === 'hotel' && (
          <HotelForm
            initialData={modal.entityData}
            onSubmit={handleFormSubmit}
            onCancel={closeModal}
          />
        )}

        {modal.type === 'booking' && (
          <BookingForm
            clients={clients}
            hotels={hotels}
            initialData={modal.entityData}
            onSubmit={handleFormSubmit}
            onCancel={closeModal}
          />
        )}
      </EntityModal>
    </Container>
  );
}
