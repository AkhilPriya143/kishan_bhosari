import { AppRoutes } from '../routes/index';

import Navbar from '../pages/navbar.page';

export function App() {
  return (
    <div>
      <Navbar />
      <AppRoutes />
    </div>
  );
}

export default App;
