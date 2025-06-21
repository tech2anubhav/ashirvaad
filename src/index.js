import React from 'react';
import ReactDOM from 'react-dom/client';
import './assets/css/style.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import Login from './Login';
import SelectPrasad from './SelectPrasad';
import MakeMalpua from './MakeMalpua';
import PrasadReady from './PrasadReady';
import FinalPage from './FinalPage';
import PhotoBooth from './PhotoBooth';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    {/* <App /> */}
    {/* <Login/> */}
    {/* <SelectPrasad/> */}
    {/* <MakeMalpua/> */}
    {/* <PrasadReady/> */}
    {/* <FinalPage/> */}
    <PhotoBooth/>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
