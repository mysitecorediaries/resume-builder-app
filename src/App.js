import { useState } from 'react';
import ResumeForm from './components/ResumeForm';
import ResumePreview from './components/ResumePreview';
import DownloadButton from './components/DownloadButton';
import './App.css';

function App() {

const[resumeData, setResumeData] = useState({});  
const[showPreview, setShowPreview] = useState(false);

const handleFormSubmit = (formData) => {
  setResumeData(formData);
  setShowPreview(true);
};
const handleEdit = () => {
  setShowPreview(false);
}

  return (
    <div className="app">
      <h1>Resume Builder App</h1>
      {!showPreview && <ResumeForm onSubmit={handleFormSubmit} initialData={resumeData} />}
      {showPreview && <ResumePreview data={resumeData} />}
      {showPreview && resumeData && (
        <div className="no-print action-buttons">
        <DownloadButton />
        <button onClick={handleEdit} className="edit-button">Edit Resume</button>
      </div>
      )}
    </div>
  );
}

export default App;
