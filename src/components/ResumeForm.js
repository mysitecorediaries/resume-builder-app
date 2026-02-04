import {useEffect, useState} from 'react';

const emptyState = {
  firstName: "",
  middleName: "",
  lastName: "",
  email: "",
  shortTitle: "",
  summary: "",
  skills: "",
  experience: "",
  education: "",
  location: ""
};

function ResumeForm({onSubmit, initialData}) {

  const [formData, setFormData] = useState(emptyState);
  const [errors, setErrors] = useState({});

   // Populate form with initial data when editing
   useEffect(() => {
    if(initialData && Object.keys(initialData).length > 0) {
      setFormData(initialData);
    }
   }, [initialData]);

    const handleSubmit = (e) => {
    e.preventDefault();
    if(validite()){
        onSubmit(formData);
    }
  };

  const validite = () => {
    const newErrors = {};
    if(!formData.firstName) newErrors.firstName = "First Name is required";
    if(!formData.lastName) newErrors.lastName = "Last Name is required";
    if(!formData.email) {newErrors.email = "Email is required";} 
    else if(!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email address is invalid";
    }
    if(!formData.shortTitle) newErrors.shortTitle = "Short Title is required";
    if(!formData.summary) newErrors.summary = "Summary is required";
    if(!formData.skills) newErrors.skills = "Skills are required";
    if(!formData.experience) {newErrors.experience = "Experience is required";} 
    else if(isNaN(formData.experience) || Number(formData.experience) < 0) {
      newErrors.experience = "Experience must be a positive number";
    }
    if(!formData.education) newErrors.education = "Education is required";
    if(!formData.location) newErrors.location = "Location is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleOnchange(e) { 
    setFormData({
    ...formData,
    [e.target.name]: e.target.value
  });
//clear error on change
    setErrors({
      ...errors,
      [e.target.name]: ''
    });

  }


return (
<form onSubmit={handleSubmit}>

<input type="text" placeholder="First Name" name="firstName" value={formData.firstName} onChange={handleOnchange} />
{errors.firstName && <span className="error">{errors.firstName}</span>}<br></br>
<input type="text" placeholder="Middle Name" name="middleName" value={formData.middleName} onChange={handleOnchange} /><br />
<input type="text" placeholder="Last Name" name="lastName" value={formData.lastName} onChange={handleOnchange} />
{errors.lastName && <span className="error">{errors.lastName}</span>}
<br />
<input type="text" placeholder="Email" name="email" value={formData.email} onChange={handleOnchange} />
{errors.email && <span className="error">{errors.email}</span>}
<br />
<input type="text" placeholder="Short Title" name="shortTitle" value={formData.shortTitle} onChange={handleOnchange} />
{errors.shortTitle && <span className="error">{errors.shortTitle}</span>}
<br />
<textarea placeholder="Resume Summary" name="summary" value={formData.summary} onChange={handleOnchange}></textarea>
{errors.summary && <span className="error">{errors.summary}</span>}
<br />
<input type="text" placeholder="Skills" name="skills" value={formData.skills} onChange={handleOnchange} />
{errors.skills && <span className="error">{errors.skills}</span>}
<br />
<input placeholder="Experience (in years)" name="experience" value={formData.experience} onChange={handleOnchange}></input>
{errors.experience && <span className="error">{errors.experience}</span>} <br></br>
<input placeholder="Education" name="education" value={formData.education} onChange={handleOnchange}></input>
{errors.education && <span className="error">{errors.education}</span>}
<br />
<input placeholder="Location" name="location" value={formData.location} onChange={handleOnchange}></input>
{errors.location && <span className="error">{errors.location}</span>}
<br />
<button type="submit">Generate Resume</button>


</form>
  );
}
export default ResumeForm; 