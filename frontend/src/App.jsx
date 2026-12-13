import { BrowserRouter } from "react-router-dom";
import { CartProvider } from "./context/CartProvider";
import ScrollToTop from "./components/ScrollToTop";
import AppRoutes from "./routes/AppRoutes";
import { AuthProvider } from "./context/AuthContext";

import { CustomerAuthProvider } from "./context/CustomerAuthContext";

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <ScrollToTop />
        <AuthProvider>
          <CustomerAuthProvider>
            <AppRoutes />
          </CustomerAuthProvider>
        </AuthProvider>
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;
