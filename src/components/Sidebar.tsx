import React from 'react';
import {
  FiEdit,
  FiSidebar,
 
} from 'react-icons/fi';

// Define the types for the props this component will receive
interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onToggle }) => {
  return (
    // Conditionally apply the 'closed' class based on the isOpen prop
    <div className={`sidebar ${!isOpen ? 'closed' : ''}`}>
      <div className="sidebar-header">
        {/* The onClick handler now calls the onToggle function from props */}
        <button className="sidebar-button" onClick={onToggle}>
          <FiSidebar />
        </button>
        
        <button className="sidebar-button new-chat-button">
          <FiEdit />
          
        </button>
      </div>
      <div className="chat-history">
        {/* History items */}
      </div>
      <div className="user-profile">
        <div className="avatar">a</div>
        <span>asdk assc</span>
      </div>
    </div>
  );
};

export default Sidebar;