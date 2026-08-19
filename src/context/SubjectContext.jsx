// src/context/SubjectContext.jsx
import { createContext, useContext, useState } from 'react';

const SubjectContext = createContext();

export const SubjectProvider = ({ children }) => {
  const [subject, setSubject] = useState(JSON.parse(localStorage.getItem('subject')));
  const [chapter, setchapter] = useState(JSON.parse(localStorage.getItem('chapter')));
  const selectSubject = (data) => {
    setSubject(data);
    localStorage.setItem('subject', JSON.stringify(data));
  };

  return (
    <SubjectContext.Provider value={{ subject, selectSubject, chapter, setchapter }}>
      {children}
    </SubjectContext.Provider>
  );
};

export const useSubject = () => useContext(SubjectContext);
