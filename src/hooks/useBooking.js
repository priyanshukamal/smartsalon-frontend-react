import React, { createContext, useContext, useState } from 'react';

const BookingContext = createContext(null);

export function BookingProvider({ children }) {
  const [confirmation, setConfirmation] = useState(null);

  const saveConfirmation = (data) => {
    const id = '#SS' + Math.floor(10000 + Math.random() * 90000);
    setConfirmation({ ...data, id });
  };

  const clearConfirmation = () => setConfirmation(null);

  return (
    <BookingContext.Provider value={{ confirmation, saveConfirmation, clearConfirmation }}>
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  return useContext(BookingContext);
}
