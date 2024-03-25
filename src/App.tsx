import { Provider } from "react-redux";
import MainInterface from "./modules/index";
import { store } from "./store";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
export const App = function () {
  return (
    <Provider store={store}>
      <MainInterface />
      {/* <Router>
        <Routes>
          <Route path="/user/:userId" element={<MainInterface />} />
          <Route index element={<Navigate to="/index" />} />
          <Route path="/index" element={<MainInterface />} />
        </Routes>
      </Router> */}
    </Provider>
  );
};
export default App;
