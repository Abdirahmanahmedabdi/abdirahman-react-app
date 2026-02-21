import './App.css'
import ThemeSwitcher from './components/ThemeSwitcher.jsx';
import Counter from './components/Counter.jsx';
import Greeting from './components/Greeting.jsx';
import Header from "./components/Header.jsx";
import Clicker from './components/Clicker.jsx';
import Inputter from './components/Inputter.jsx';
import WelcomeMessage from './components/WelcomeMessage.jsx';
import Dashboard from './components/Dashboard.jsx';
import Notification from './components/Notification.jsx';
function App() {

  return (
    <>
      <ThemeSwitcher />
      <Greeting name="Abdirahman" surname="Ahmed" />
      <Counter />
      <Header />
      <Header />
      <Header />
      <Header />
      <Clicker />
      <Inputter />
      <WelcomeMessage />
      <Notification hasNewMessage = {true} />
      <Dashboard isLoggedIn = {false} />
    </>
  );
}

export default App
 