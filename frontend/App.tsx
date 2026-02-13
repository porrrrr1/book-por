import { AuthProvider } from './src/context/AuthContext';
import { SweetAlertProvider } from './src/context/SweetAlertContext';
import AppNavigator from './src/navigation/AppNavigator';
import './global.css';

export default function App() {
  return (
    <AuthProvider>
      <SweetAlertProvider>
        <AppNavigator />
      </SweetAlertProvider>
    </AuthProvider>
  );
}
