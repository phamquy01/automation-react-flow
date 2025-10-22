/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useState, Suspense } from 'react';

export const ModalContext = createContext({
  openModal: () => {},
  closeModal: () => {},
});

export default function NodeModalProvider({ children }) {
  const [modalState, setModalState] = useState({
    nodeType: null,
    nodeData: null,
  });

  const openModal = (nodeType, nodeData) =>
    setModalState({ nodeType, nodeData });
  const closeModal = () => setModalState({ nodeType: null, nodeData: null });

  const ModalComponent = React.useMemo(() => {
    if (!modalState.nodeType) return null;
    const fileName =
      modalState.nodeType.charAt(0).toUpperCase() +
      modalState.nodeType.slice(1);
    return React.lazy(() => import(`./modals/${fileName}NodeModal.jsx`));
  }, [modalState.nodeType]);

  return (
    <ModalContext.Provider value={{ openModal, closeModal }}>
      {children}

      <Suspense fallback={null}>
        {ModalComponent && (
          <ModalComponent data={modalState.nodeData} onClose={closeModal} />
        )}
      </Suspense>
    </ModalContext.Provider>
  );
}
