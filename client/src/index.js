import React from "react";
import ReactDOM from "react-dom";
import App from "./App";
import store from "./redux/store";
import axios from "axios";

import "./index.css";

import { Provider } from "react-redux";
import { positions, transitions, Provider as AlertProvider } from "react-alert";
import AlertTemplate from "react-alert-template-basic";

// CRA "proxy" only works in local dev. In production relative /api calls
// would hit the Vercel frontend (405), so point axios at the backend.
axios.defaults.baseURL =
  process.env.REACT_APP_API_URL || "https://erp-backend-13gm.onrender.com";

const options = {
  timeout: 5000,
  position: positions.BOTTOM_CENTER,
  transition: transitions.SCALE,
};

ReactDOM.render(
  <React.StrictMode>
    <Provider store={store}>
      <AlertProvider template={AlertTemplate} {...options}>
        <App />
      </AlertProvider>
    </Provider>
  </React.StrictMode>,
  document.getElementById("root")
);
