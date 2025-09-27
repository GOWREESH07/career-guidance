'use client';

import React, { useEffect } from 'react';

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  closeButton?: boolean;
  preventCloseOnBackdrop?: boolean;
}

const sizeClass: Record<NonNullable<ModalProps['size']>, string> = {
  sm: 'max-width-420',
  md: 'max-width-560',
  lg: 'max-width-760',
  xl: 'max-width-980',
};

export default function Modal({
  isOpen,
  onClose,
  title,
  description,
  children,
  size = 'md',
  closeButton = true,
  preventCloseOnBackdrop = false,
}: ModalProps) {

  // Close on ESC
  useEffect(() => {
    if (!isOpen) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [isOpen, onClose]);

  const onBackdrop = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    if (preventCloseOnBackdrop) return;
    if (e.target === e.currentTarget) onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="modal-root" onMouseDown={onBackdrop}>
      <div className={`modal ${sizeClass[size]}`} role="dialog" aria-modal="true">
        {(title || closeButton) && (
          <div className="modal-header">
            <div className="modal-header-text">
              {title && <h3 className="modal-title">{title}</h3>}
              {description && <p className="modal-desc">{description}</p>}
            </div>

            {closeButton && (
              <button className="modal-close" onClick={onClose} aria-label="Close">
                ✕
              </button>
            )}
          </div>
        )}

        <div className="modal-body">
          {children}
        </div>

        {/* Optional footer slot could go here */}
      </div>
    </div>
  );
}
