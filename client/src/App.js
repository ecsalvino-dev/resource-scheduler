import React from 'react';
import { BrowserRouter as Router, Route} from 'react-router-dom';
import jwt_decode from 'jwt-decode';
import setAuthToken from './utils/setAuthToken';
import { Provider } from 'react-redux';
import { persistor, store } from './store';
import { PersistGate } from 'redux-persist/lib/integration/react';

import { setCurrentUser } from './actions/authActions';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Spinner from './components/common/Spinner';
import Login from './components/Login';
import Register from './components/Register';
import ForgotPassword from './components/ForgotPassword';
import ChangePassword from './components/ChangePassword';
import TicketList from './components/TicketList';
import UserList from './components/UserList';
import Report from './components/Report';

if (localStorage.jwtToken) {
  setAuthToken(localStorage.jwtToken);
  const decoded = jwt_decode(localStorage.jwtToken);
  store.dispatch(setCurrentUser(decoded));
}

function App() {
    return (
        <Provider store={ store }>
        <PersistGate loading={<Spinner />} persistor={persistor}>
        <Router>
            <div className="App">
                <Navbar />
                <Route exact path="/" component={Login} />
                <Route exact path="/dashboard" component={TicketList} />
                <Route exact path="/users" component={UserList} />
                <Route exact path="/reports" component={Report} />
                <Route exact path="/register" component={Register} />
                <Route exact path="/forgotpassword" component={ForgotPassword} />
                <Route exact path="/changepassword" component={ChangePassword} />
                <Footer />
            </div>
        </Router>
        </PersistGate>
        </Provider>
    );
}

export default App;
