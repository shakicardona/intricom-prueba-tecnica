'use client';

import React from 'react';
import { Dialog } from '@radix-ui/themes';

interface EntityModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  children: React.ReactNode;
}

export function EntityModal({
  isOpen,
  onOpenChange,
  title,
  description,
  children,
}: EntityModalProps) {
  return (
    <Dialog.Root open={isOpen} onOpenChange={onOpenChange}>
      <Dialog.Content maxWidth="500px" style={{ padding: '24px' }}>
        <Dialog.Title size="5" mb="1" weight="bold">
          {title}
        </Dialog.Title>
        {description && (
          <Dialog.Description size="2" mb="4" color="gray">
            {description}
          </Dialog.Description>
        )}
        <div style={{ marginTop: '16px' }}>
          {children}
        </div>
      </Dialog.Content>
    </Dialog.Root>
  );
}
