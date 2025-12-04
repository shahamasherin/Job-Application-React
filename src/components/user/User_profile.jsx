import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { FaEdit, FaCheck } from "react-icons/fa";
import './User_profile.css'

function User_profile() {
  const [user, setUser] = useState({})
  const [editingField, setEditingField] = useState(null)
  const [editedValue, setEditedValue] = useState("")
  const [editedFile, setEditedFile] = useState(null)

  useEffect(() => {
    const fetchUser = async () => {
      const lid = sessionStorage.getItem('lid')
      const userData = { id: lid }

      const response = await axios.post('http://127.0.0.1:8000/myapp/user_profile/', userData)
      setUser(response.data)
    }

    fetchUser()
  }, [])

  const handleEdit = (field) => {
    setEditingField(field)
    setEditedValue(user[field])
  }

  const handleFileChange = (e) => {
    setEditedFile(e.target.files[0])
  }

  const handleSave = async (field) => {
    const lid = sessionStorage.getItem('lid')
    const formData = new FormData()
    formData.append('id', lid)

    if (field === 'username') formData.append('name', editedValue)
    else if (field === 'email') formData.append('email', editedValue)
    else if (field === 'phone') formData.append('phone', editedValue)
    else if (field === 'education') formData.append('education', editedValue)
    else if (field === 'age') formData.append('age', editedValue)
    else if (field === 'photo') formData.append('photo', editedFile)
    else if (field === 'resume') formData.append('resume', editedFile)

    try {
      const response = await axios.post(
        'http://127.0.0.1:8000/myapp/edit_user_profile/',
        formData,
        { headers: { 'Content-Type': 'multipart/form-data' } }
      )

      // ✅ Update user state correctly with full URLs
      if (field === 'photo' || field === 'resume') {
        const updatedFile = response.data[field]
        console.log('Updated URL from backend:', response.data[field]);

        if (updatedFile) {
          setUser((prev) => ({
            ...prev,
            [field]: updatedFile.startsWith('http')
              ? updatedFile
              : `http://127.0.0.1:8000${updatedFile}`,
          }))
        }
      } else {
        setUser((prev) => ({ ...prev, [field]: editedValue }))
      }

      alert("Updated successfully ✅")
    } catch (error) {
      console.error('Error updating field:', error)
      alert('Error updating field ❌')
    }

    setEditingField(null)
    setEditedFile(null)
  }

  return (
    <div className="user-profile-page">
      <div className="user-profile-card">
        <div className="profile-header">
          <h3>User Profile</h3>
        </div>

        <div className="profile-body">
          {/* Profile Photo */}
          <div className="profile-info-row">
            <strong>Photo:</strong>
            {editingField === 'photo' ? (
              <>
                <input type="file" accept="image/*" onChange={handleFileChange} />
                <FaCheck className="icon save-icon" onClick={() => handleSave('photo')} />
              </>
            ) : (
              <>
                {user.photo ? (
                  <img
                    src={
                      user.photo.startsWith('http')
                        ? user.photo
                        : `http://127.0.0.1:8000${user.photo}`
                    }
                    alt="User"
                    className="user-photo"
                  />
                ) : (
                  <span>No photo uploaded</span>
                )}
                <FaEdit className="icon edit-icon" onClick={() => handleEdit('photo')} />
              </>
            )}
          </div>

          <div className="profile-info">
            {['username', 'email', 'phone', 'age', 'education'].map((field) => (
              <div key={field} className="profile-info-row">
                <strong>{field.charAt(0).toUpperCase() + field.slice(1)}:</strong>
                {editingField === field ? (
                  <>
                    <input
                      type="text"
                      value={editedValue}
                      onChange={(e) => setEditedValue(e.target.value)}
                      className="edit-input"
                    />
                    <FaCheck
                      className="icon save-icon"
                      onClick={() => handleSave(field)}
                    />
                  </>
                ) : (
                  <>
                    <span>{user[field]}</span>
                    <FaEdit
                      className="icon edit-icon"
                      onClick={() => handleEdit(field)}
                    />
                  </>
                )}
              </div>
            ))}

            {/* Resume */}
            <div className="profile-info-row">
              <strong>Resume:</strong>
              {editingField === 'resume' ? (
                <>
                  <input type="file" accept=".pdf,.doc,.docx" onChange={handleFileChange} />
                  <FaCheck className="icon save-icon" onClick={() => handleSave('resume')} />
                </>
              ) : (
                <>
                  {user.resume ? (
                    <a
                      href={
                        user.resume.startsWith('http')
                          ? user.resume
                          : `http://127.0.0.1:8000${user.resume}`
                      }
                      target="_blank"
                      rel="noreferrer"
                      className="resume-link"
                    >
                      View Resume
                    </a>
                  ) : (
                    <span>No resume uploaded</span>
                  )}
                  <FaEdit className="icon edit-icon" onClick={() => handleEdit('resume')} />
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default User_profile
