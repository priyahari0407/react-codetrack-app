import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";

function Dashboard() {
  const { user, logout } = useContext(AuthContext);
  const [languages, setLanguages] = useState(() => {
    const saved = localStorage.getItem("languages");
    return saved ? JSON.parse(saved) : [];
  });
  const [newLang, setNewLang] = useState("");

  //Load saved languages when dashboard mounts

  // useEffect(()=>{
  //     const savedLangs = localStorage.getItem("languages");
  //     if(savedLangs)
  //     {
  //         try{
  //         setLanguages(JSON.parse(savedLangs));
  //         }
  //         catch(err)
  //         {
  //             console.error("Failed to parse languages",err);
  //         }
  //     }
  // },[]);

  //Save language to local storage whenever languages change
  useEffect(() => {
    localStorage.setItem("languages", JSON.stringify(languages));
  }, [languages]);

  const addLanguage = () => {
    if (newLang.trim() !== "") {
      setLanguages([...languages, newLang]);
      setNewLang("");
    }
  };
  const deleteLanguage = (langToDelete) => {
    setLanguages(languages.filter((lang) => lang !== langToDelete));
  };

  //Add Level/Badge logic
  const goal = 10; //target no of languages
  let level = "";
  let badgeColor = "";

  if (languages.length <= 3) {
    level = "Beginner";
    badgeColor = "bg-red-500";
  } else if (languages.length <= 6) {
    level = "Intermediate";
    badgeColor = "bg-yellow-500";
  } else {
    level = "Expert";
    badgeColor = "bg-green-500";
  }

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Hello, {user?.name}</h1>
      <h3>Programming Languages Tracker</h3>

      {/* Badge / Level */}
      <div className="my-4">
        <span
          className={`text-white px-3 py-1 rounded-full ${
            languages.length <= 3
              ? "bg-red-500"
              : languages.length <= 6
              ? "bg-yellow-500"
              : "bg-green-500"
          }`}
        >
          {level} Badge
        </span>
      </div>

      <div className="input-group mb-3 justify-center">
        <input
          type="text"
          className="form-control w-50"
          placeholder="Add a new Language"
          value={newLang}
          onChange={(e) => setNewLang(e.target.value)}
        />
        <button className="btn btn-primary" onClick={addLanguage}>
          Add
        </button>
      </div>

      {/* Display */}
      <ul className="list-unstyled">
        {languages.map((lang, index) => (
          <li key={index}>
            {lang}{" "}
            <button
              className="btn btn-sm btn-outline-danger"
              onClick={() => deleteLanguage(lang)}
            >
              X
            </button>
          </li>
        ))}
      </ul>
      {/* Logout button triggers modal */}
      <button
        className="btn btn-danger mt-4"
        data-bs-toggle="modal"
        data-bs-target="#logoutModal"
      >
        Logout
      </button>

      {/* Bootstrap Modal */}
      <div
        className="modal fade"
        id="logoutModal"
        tabIndex="-1"
        aria-labelledby="logoutModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title" id="logoutModalLabel">
                Confirm Logout
              </h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>
            <div className="modal-body">Are you sure you want to log out?</div>
            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-secondary"
                data-bs-dismiss="modal"
              >
                Cancel
              </button>
              <button
                type="button"
                className="btn btn-danger"
                data-bs-dismiss="modal"
                onClick={logout}
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
