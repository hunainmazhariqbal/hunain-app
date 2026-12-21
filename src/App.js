
import { Auth0Provider } from '@auth0/auth0-react';
import './App.css';
import Task from './components/Task';
// import Work from './components/Recharts';


function App() {
  return (<div>
    {/* <Auth0Provider
        domain="dev-y4u7cinbwwfhv6yh.us.auth0.com"
        clientId="VZxaTHzP1mhi4IXGanySrWcW1lYN8TYv"
        authorizationParams={{ redirect_uri: window.location.origin }}
      >
        <Work />
      </Auth0Provider> */}
    <Task />

  </div>
  );
}

export default App;
