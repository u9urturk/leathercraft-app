import { BrowserRouter as Router } from 'react-router-dom';

import MainPage from './components/pages/MainPage';

function App() {
  return (
    <Router>
      <MainPage></MainPage>
    </Router>
  );
}

export default App;