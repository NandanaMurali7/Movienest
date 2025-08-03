import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import reportWebVitals from './reportWebVitals';
import New from './New';
import Navbar from './Navbar';
import Gallery from './Gallery';
import List from './List/List';
import Movies from './Folder/Movies';
import Info from './Information/Info';
import Footer from './Footer/Footer';
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <Navbar />
    <New />
    <Gallery />
    <List />
    <Movies />
    <Info />
    <Footer />
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
