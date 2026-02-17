import './App.css';
import { ReferralProvider } from './features/ReferralBuilder/context/ReferralContext';
import ReferralBuilder from './features/ReferralBuilder/ReferralBuilder';

function App() {
  return (
    <ReferralProvider>
      <ReferralBuilder />
    </ReferralProvider>
  );
}

export default App;
