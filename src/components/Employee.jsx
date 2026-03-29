import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function EmployeeForm({ currentEmployee }) {
  const [name, setName] = useState(currentEmployee?.name || "");
  const [email, setEmail] = useState(currentEmployee?.email || "");
  const [bio, setBio] = useState(currentEmployee?.bio || "");
  const [image, setImage] = useState(currentEmployee?.image || "");
  const [imageFile, setImageFile] = useState(null);
  const [selected, setSelected] = useState(currentEmployee?.selected || false);
  const navigate = useNavigate();

  // Handle image upload preview
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result); // base64 preview
      };
      reader.readAsDataURL(file);
    }
  };

  // Toggle selected state
  const toggleSelect = () => {
    setSelected(!selected);
  };

  // Save employee data to localStorage
const handleSave = async () => {
  const formData = new FormData();
  formData.append("name", name);
  formData.append("email", email);
  formData.append("bio", bio);
  formData.append("selected", selected);
  if (imageFile) {
    formData.append("profile_file", imageFile); // send actual file
  }

  try {
    const res = await fetch("http://localhost:8000/api/employee/update/", {
      method: "POST",
      body: formData, // ✅ no headers, browser sets multipart/form-data
    });

    const data = await res.json();
    console.log("Saved employee:", data);

    navigate("/team"); // redirect to team page
  } catch (err) {
    console.error("Error saving employee:", err);
  }
};


  return (
    <div className="p-8 max-w-md mx-auto my-20">
      <h2 className="text-2xl font-bold mb-4">Edit Your Profile</h2>
      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="w-full border p-2 rounded mb-2"
      />
      <textarea
        placeholder="Bio"
        value={bio}
        onChange={(e) => setBio(e.target.value)}
        className="w-full border p-2 rounded mb-2"
      />
      <input
        type="file"
        accept="image/*"
        onChange={handleImageChange}
        className="w-full border p-2 rounded"
      />

      {image && (
        <div className="text-center">
          <img
            src={image}
            alt="Preview"
            className="w-24 h-24 object-cover rounded-full mx-auto mb-3"
          />
        </div>
      )}

      <button
        onClick={toggleSelect}
        className={`w-full py-2 rounded mt-3 transition ${
          selected ? "bg-green-600 text-white" : "bg-gray-300 text-black"
        }`}
      >
        {selected ? "Selected" : "Select"}
      </button>

      <button
        onClick={handleSave}
        className="w-full bg-teal-600 text-white py-2 rounded hover:bg-teal-700 transition mt-5"
      >
        Save
      </button>
    </div>
  );
}

export default EmployeeForm;
