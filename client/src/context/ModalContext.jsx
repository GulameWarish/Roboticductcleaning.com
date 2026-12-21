import React, { createContext, useContext, useState } from 'react';

const ModalContext = createContext();

export const ModalProvider = ({ children }) => {
  const [isInspectionOpen, setIsInspectionOpen] = useState(false);
  const [isBrochureOpen, setIsBrochureOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('');

  const openInspectionModal = (serviceName = '') => {
    setSelectedService(serviceName);
    setIsInspectionOpen(true);
  };

  const closeInspectionModal = () => {
    setIsInspectionOpen(false);
    setSelectedService('');
  };

  const openBrochureModal = () => setIsBrochureOpen(true);
  const closeBrochureModal = () => setIsBrochureOpen(false);

  return (
    <ModalContext.Provider
      value={{
        isInspectionOpen,
        openInspectionModal,
        closeInspectionModal,
        selectedService,
        isBrochureOpen,
        openBrochureModal,
        closeBrochureModal,
        isCertModalOpen: false,
        openCertModal: () => {},
        closeCertModal: () => {},
        selectedCertId: '',
      }}
    >
      {children}
    </ModalContext.Provider>
  );
};

export const useModal = () => useContext(ModalContext);

