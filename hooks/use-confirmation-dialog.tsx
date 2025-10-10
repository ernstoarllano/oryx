import { useState } from 'react';

import { ConfirmationDialog } from '@/components/dialogs/confirmation-dialog';

interface ConfirmationConfig {
  title: string;
  description: string;
  confirmText?: string;
  cancelText?: string;
  variant?: 'default' | 'destructive';
  onConfirm: () => void;
  isLoading?: boolean;
}

export function useConfirmationDialog() {
  const [open, setOpen] = useState(false);
  const [config, setConfig] = useState<ConfirmationConfig | null>(null);

  const showDialog = (dialogConfig: ConfirmationConfig) => {
    setConfig(dialogConfig);
    setOpen(true);
  };

  const hideDialog = () => {
    setOpen(false);
    setConfig(null);
  };

  const DialogComponent = config ? (
    <ConfirmationDialog
      open={open}
      onOpenChange={setOpen}
      title={config.title}
      description={config.description}
      confirmText={config.confirmText}
      cancelText={config.cancelText}
      variant={config.variant}
      onConfirm={config.onConfirm}
      isLoading={config.isLoading}
    />
  ) : null;

  return {
    showDialog,
    hideDialog,
    DialogComponent
  };
}
