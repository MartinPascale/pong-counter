import { useState } from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';

import Counter from 'containers/Counter';
import StartMenu from 'containers/StartMenu';
import ThemeToggle from 'components/ThemeToggle';
import { ThemeProvider, useTheme } from 'context/ThemeContext';

import 'styles/index.css';

const AppContent = ({ names, handleContinue }) => {
  const { isDarkMode } = useTheme();

  return (
    <div className={`App ${isDarkMode ? 'dark' : ''}`}>
      <ThemeToggle />
      <Switch>
        <Route path="/counter">
          <Counter names={names} />
        </Route>
        <Route path="/">
          <StartMenu handleContinue={handleContinue} />
        </Route>
      </Switch>
    </div>
  );
};

function App() {
  const [names, setNames] = useState({});

  const handleContinue = (nameObj) => {
    setNames(nameObj);
  };

  return (
    <ThemeProvider>
      <Router>
        <AppContent names={names} handleContinue={handleContinue} />
      </Router>
    </ThemeProvider>
  );
}

export default App;
