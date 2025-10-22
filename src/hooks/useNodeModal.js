import { useContext } from 'react';
import { ModalContext } from '@/pages/flow/NodeModalProvider';

export const useNodeModal = () => useContext(ModalContext);
