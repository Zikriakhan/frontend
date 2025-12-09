// src/components/admin/Dashboard.jsx
import React, { useState } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
import AddCourse from './AddCourse';
import AddModule from './AddModule';
import AddTopic from './AddTopic';
import MCQManager from './MCQManager';

const Dashboard = () => {
  const [activeSection, setActiveSection] = useState('courses');
  const [courses, setCourses] = useState([]);
  const [modules, setModules] = useState([]);
  const [topics, setTopics] = useState([]);
  const [mCQManager, setMCQManager] = useState([]);


  const renderMainContent = () => {
    switch (activeSection) {
      case 'courses':
        return (
          <AddCourse 
            courses={courses} 
            setCourses={setCourses} 
          />
        );
      case 'modules':
        return (
          <AddModule 
            modules={modules} 
            setModules={setModules} 
            courses={courses} 
          />
        );
      case 'topics':
        return (
          <AddTopic 
            topics={topics} 
            setTopics={setTopics} 
            modules={modules} 
          />
        );
        case 'MCQManager':
        return (
          <MCQManager/>
        )
      default:
        return <AddCourse courses={courses} setCourses={setCourses} />;
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar 
        activeSection={activeSection} 
        setActiveSection={setActiveSection} 
      />
      <div className="flex-1 lg:ml-64">
        <Header />
        <main className="p-6">
          {renderMainContent()}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;