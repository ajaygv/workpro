import React, { useEffect, useState } from "react";
import axios from "axios";

const AboutUs = ({ user }) => {
  const [about, setAbout] = useState("");
  const [editing, setEditing] = useState(false);

  // Load about us content
  useEffect(() => {
    const fetchAbout = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/about");
        if (res.data && res.data.content) {
          setAbout(res.data.content);
        }
      } catch (err) {
        console.error("Error fetching About Us content", err);
      }
    };
    fetchAbout();
  }, []);

  // Save updated content
  const handleSave = async () => {
    try {
      await axios.put(
        "http://localhost:5000/api/about",
        { content: about },
        {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
        }
      );
      setEditing(false);
    } catch (err) {
      console.error("Error saving About Us content", err);
    }
  };

  return (
    <div>
      <h2>About Us</h2>

      {editing ? (
        <>
          <textarea
            value={about}
            onChange={(e) => setAbout(e.target.value)}
            rows={6}
            cols={50}
          />
          <br />
          <button onClick={handleSave}>Save</button>
          <button onClick={() => setEditing(false)}>Cancel</button>
        </>
      ) : (
        <>
          <p>{about}</p>
          {(user.role === "admin" || user.role === "hr") && (
            <button onClick={() => setEditing(true)}>Edit</button>
          )}
        </>
      )}
    </div>
  );
};

export default AboutUs;
