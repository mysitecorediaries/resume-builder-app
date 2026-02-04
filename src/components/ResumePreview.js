function ResumePreview({data}) {
  return (
    <div id="resume">
      <p><strong>Name:</strong> {data.firstName} {data.middleName} {data.lastName}</p>
      <p><strong>Email:</strong> {data.email}</p>
      <p><strong>Title:</strong> {data.shortTitle}</p>
      <p><strong>Summary:</strong> {data.summary}</p>
      <p><strong>Skills:</strong> {data.skills}</p>
      <p><strong>Experience:</strong> {data.experience} years</p>
      <p><strong>Education:</strong> {data.education}</p>
      <p><strong>Location:</strong> {data.location}</p>
    </div>
  );
}
export default ResumePreview;