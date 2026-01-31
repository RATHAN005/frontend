import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const login = async (email, password) => {
    // Mock login - determine role based on email
    let role = 'employee';
    if (email.includes('admin')) role = 'admin';
    else if (email.includes('hr')) role = 'hr';
    else if (email.includes('manager')) role = 'manager';

    // Extract name from email (before @)
    const emailPrefix = email.split('@')[0];
    // Convert email prefix to proper name format (e.g., rathan -> Rathan, john.doe -> John Doe)
    const name = emailPrefix
      .split(/[._-]/)
      .map(part => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
      .join(' ');

    const mockUser = {
      id: '1',
      name: name,
      email,
      role,
      employeeId: role === 'employee' ? 'EMP001' : role === 'hr' ? 'HR001' : role === 'manager' ? 'MGR001' : 'ADM001',
      department: role === 'admin' ? 'Administration' : role === 'hr' ? 'Human Resources' : 'Engineering',
      designation: role === 'admin' ? 'System Administrator' : role === 'hr' ? 'HR Manager' : role === 'manager' ? 'Engineering Manager' : 'Senior Developer',
    };

    setUser(mockUser);
  };

  const logout = () => {
    setUser(null);
  };

  const switchRole = (role) => {
    if (user) {
      setUser({
        ...user,
        role,
        employeeId: role === 'employee' ? 'EMP001' : role === 'hr' ? 'HR001' : role === 'manager' ? 'MGR001' : 'ADM001',
        department: role === 'admin' ? 'Administration' : role === 'hr' ? 'Human Resources' : 'Engineering',
        designation: role === 'admin' ? 'System Administrator' : role === 'hr' ? 'HR Manager' : role === 'manager' ? 'Engineering Manager' : 'Senior Developer',
      });
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, switchRole }}>
      {children}
    </AuthContext.Provider>
  );
};
