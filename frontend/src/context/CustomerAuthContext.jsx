import { createContext, useCallback, useEffect, useState } from "react";

import customerApi from "../services/customerApi";

export const CustomerAuthContext = createContext(null);

export const CustomerAuthProvider = ({ children }) => {
  const [customer, setCustomer] = useState(null);
  const [loading, setLoading] = useState(true);

  // Save login or registration session
  const saveSession = (data) => {
    localStorage.setItem("royal-dine-customer-token", data.token);
    localStorage.setItem("royal-dine-customer", JSON.stringify(data.customer));

    setCustomer(data.customer);
  };

  // Synchronize updated customer information
  const updateCustomer = useCallback((updatedCustomer) => {
    setCustomer((currentCustomer) => {
      const nextCustomer = {
        ...(currentCustomer || {}),
        ...updatedCustomer,
      };

      localStorage.setItem("royal-dine-customer", JSON.stringify(nextCustomer));

      return nextCustomer;
    });
  }, []);

  // Logout
  const logout = useCallback(() => {
    localStorage.removeItem("royal-dine-customer-token");
    localStorage.removeItem("royal-dine-customer");

    setCustomer(null);
  }, []);

  // Register customer
  const register = async (customerData) => {
    const response = await customerApi.post(
      "/customers/register",
      customerData,
    );

    saveSession(response.data);
    return response.data;
  };

  // Login customer
  const login = async (email, password) => {
    const response = await customerApi.post("/customers/login", {
      email,
      password,
    });

    saveSession(response.data);
    return response.data;
  };

  // Load authenticated customer
  const loadCustomer = useCallback(async () => {
    const token = localStorage.getItem("royal-dine-customer-token");

    if (!token) {
      setLoading(false);
      return;
    }

    try {
      const response = await customerApi.get("/customers/me");
      const customerData = response.data.customer;

      setCustomer(customerData);

      localStorage.setItem("royal-dine-customer", JSON.stringify(customerData));
    } catch {
      logout();
    } finally {
      setLoading(false);
    }
  }, [logout]);

  useEffect(() => {
    loadCustomer();
  }, [loadCustomer]);

  const value = {
    customer,
    loading,
    isCustomerAuthenticated: Boolean(customer),
    register,
    login,
    logout,
    updateCustomer,
  };

  return (
    <CustomerAuthContext.Provider value={value}>
      {children}
    </CustomerAuthContext.Provider>
  );
};
