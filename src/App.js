import React, { useState, useEffect } from "react";
import axios from "axios";

function App() {
  // State for storing the list of companies
  const [companies, setCompanies] = useState([]);
  
  // State for the form data
  const [formData, setFormData] = useState({
    company_name: "",
    email_id: "",
    company_code: "",
    website: "",
  });

  // 1. Fetch Data from Django (READ)
  const fetchCompanies = async () => {
    try {
      const response = await axios.get("http://127.0.0.1:8000/api/companies/");
      setCompanies(response.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  // Run fetchCompanies when the app starts
  useEffect(() => {
    fetchCompanies();
  }, []);

  // 2. Handle Form Input Changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // 3. Submit Form to Create New Company (CREATE)
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://127.0.0.1:8000/api/companies/", formData);
      alert("Company Added Successfully!");
      setFormData({ company_name: "", email_id: "", company_code: "", website: "" }); // Clear form
      fetchCompanies(); // Refresh the list
    } catch (error) {
      console.error("Error creating company:", error);
      alert("Error adding company. Make sure the data is valid.");
    }
  };

  // 4. Delete a Company (DELETE)
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this company?")) {
      try {
        await axios.delete(`http://127.0.0.1:8000/api/companies/${id}/`);
        fetchCompanies(); // Refresh the list
      } catch (error) {
        console.error("Error deleting company:", error);
      }
    }
  };

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">Chanakya University - Company Manager</h1>

      {/* --- ADD COMPANY FORM --- */}
      <div className="card p-4 mb-5 shadow">
        <h4 className="mb-3">Add New Company</h4>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Company Name</label>
            <input 
              type="text" className="form-control" 
              name="company_name" value={formData.company_name} 
              onChange={handleChange} required minLength="5" 
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Email ID</label>
            <input 
              type="email" className="form-control" 
              name="email_id" value={formData.email_id} 
              onChange={handleChange} required 
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Company Code</label>
            <input 
              type="text" className="form-control" 
              name="company_code" value={formData.company_code} 
              onChange={handleChange} 
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Website</label>
            <input 
              type="url" className="form-control" 
              name="website" value={formData.website} 
              onChange={handleChange} 
            />
          </div>
          <button type="submit" className="btn btn-primary">Add Company</button>
        </form>
      </div>

      {/* --- COMPANY LIST TABLE --- */}
      <div className="card p-4 shadow">
        <h4>Company List</h4>
        <table className="table table-striped table-hover mt-3">
          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Code</th>
              <th>Website</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {companies.map((company) => (
              <tr key={company.id}>
                <td>{company.id}</td>
                <td>{company.company_name}</td>
                <td>{company.email_id}</td>
                <td>{company.company_code}</td>
                <td>
                  {company.website && (
                    <a href={company.website} target="_blank" rel="noreferrer">
                      Link
                    </a>
                  )}
                </td>
                <td>
                  <button 
                    className="btn btn-danger btn-sm" 
                    onClick={() => handleDelete(company.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;