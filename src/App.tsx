// import React from 'react';
import Sidebar from './components/Sidebar';
import ChatArea from './components/ChatArea';
import { useState } from 'react';
import './App.css';
import { FiSidebar } from 'react-icons/fi'; // <-- Import the icon here
import './App.css';


function App() {
  const [isSidebarOpen, setSidebarOpen] = useState(true);

  const toggleSidebar = () => {
    setSidebarOpen(!isSidebarOpen);
  };
  return (
    <div className="app-container">
       <Sidebar isOpen={isSidebarOpen} onToggle={toggleSidebar} />
      <ChatArea />

      {/* This button appears only when the sidebar is closed */}
      {!isSidebarOpen && (
        <button className="reopen-sidebar-button" onClick={toggleSidebar}>
          <FiSidebar />
        </button>
      )}

    </div>
    
  );
}

export default App;
