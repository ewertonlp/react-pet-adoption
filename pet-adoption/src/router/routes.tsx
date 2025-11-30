import { createBrowserRouter } from 'react-router-dom';

import Home from '../pages/home.tsx'
import DetalhesPet from '../pages/petDetails.tsx'
import PaginaNaoEncontrada from '../pages/404.tsx'
import RootLayout from '../layouts/rootLayout.tsx'
import LoginPage from '../pages/auth/loginPage.tsx'
import RegisterPage from '../pages/auth/registerPage.tsx'
import AuthGuard from '../components/authGuard.tsx'
import Dashboard from '../pages/user/dashboard.tsx'
import CompleteRegistration from '../pages/user/completeRegistration.tsx'
import UserLayout from '../layouts/userLayout.tsx'
import ListaAnimaisPage from '../pages/pets/petList.tsx';

const router = createBrowserRouter([
    
    {
      path: '/',
      element: <RootLayout />,
      errorElement: <PaginaNaoEncontrada />,
      children: [
        { index: true, element: <Home /> },
        { path: '/pets/pet-list', element: <ListaAnimaisPage /> },
        { path: 'adota/:animalId', element: <DetalhesPet /> },
        { path: 'login', element: <LoginPage /> },
        { path: 'register', element: <RegisterPage /> },
      ]
    },
    {
      path: 'user',
      element: (
        <AuthGuard>
          <UserLayout />
        </AuthGuard>
      ),
      errorElement: <PaginaNaoEncontrada />,
      children: [
        { index: true, element: <Dashboard /> },
        { path: 'complete-registration', element: <CompleteRegistration /> },
      ]
    },
    
]);


export default router;