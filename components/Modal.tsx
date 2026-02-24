'use client';

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  onConfirm?: () => void;
  confirmText?: string;
  cancelText?: string;
  hideDefaultActions?: boolean;
}

export function Modal({ isOpen, onClose, title, children, onConfirm, confirmText = 'Confirmar', cancelText = 'Cancelar', hideDefaultActions = false }: ModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#001e2d]/70 backdrop-blur-sm p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            className="bg-white w-full max-w-2xl rounded-[48px] p-8 shadow-[0_40px_60px_#092d3b] max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-[#0d445b] text-2xl font-semibold mb-6">{title}</h3>
            <div className="mb-8">{children}</div>
            {!hideDefaultActions && (
              <div className="flex flex-col gap-3">
                {onConfirm && (
                  <button
                    onClick={onConfirm}
                    className="w-full bg-[#1d6f8f] text-white py-4 rounded-full font-bold hover:bg-[#145c7a] transition-colors"
                  >
                    {confirmText}
                  </button>
                )}
                <button
                  onClick={onClose}
                  className="w-full bg-[#c1d5e4] text-[#1a3e4e] py-4 rounded-full font-bold hover:bg-[#a8c3d6] transition-colors"
                >
                  {cancelText}
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
