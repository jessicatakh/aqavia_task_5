import { useTranslation } from "react-i18next";
import { useState } from "react";
import profile from "../assets/profile.gif";

export default function Profile() {
    
 const { t } = useTranslation();

    const [image, setImage] = useState(() => {
        const saved = localStorage.getItem("profile-image");
        return saved ? saved : profile;
    });

  const [name, setName] = useState(() => {
    const saved = localStorage.getItem("profile-name");
    return saved ? saved : t("profile.defaultName") || "User Name";
  });

 
     const [editing, setEditing] = useState(false);
  
  
     const [tempName, setTempName] = useState(name);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
            reader.onload = () => {
                setImage(reader.result);
            localStorage.setItem("profile-image", reader.result);
            };
          
              reader.readAsDataURL(file);
        };

  const saveName = () => {
    setName(tempName);
             localStorage.setItem("profile-name", tempName);
    setEditing(false);
  };

  return (
    <section className="card">
      <h1>{t("profile.title")}</h1>

      <div className="profile-container">
        <div className="profile-img-wrapper">
          <img src={image} alt="profile" className="profile-img" />

          <label className="upload-btn">
            {t("profile.upload")}
            <input type="file" accept="image/*" onChange={handleImageChange} />
          </label>
        </div>

        {!editing && (
                <div className="name-box">
                    <h2 className="profile-name">{name}</h2>

                    <button
                    className="btn edit-btn"
                    onClick={() => setEditing(true)}
                    >
              {t("profile.editName")}
            </button>
          </div>
        )}

        {editing && (
            <div className="edit-name-box">
                <input
                className="name-input"
                type="text"
                placeholder={t("profile.placeholder") || ""}
                value={tempName}
                onChange={(e) => setTempName(e.target.value)}
                />

                <div className="edit-actions">
                <button className="btn" onClick={saveName}>
                    {t("profile.save")}
                </button>

              <button
                className="btn"
                onClick={() => {
                  setTempName(name);
                  setEditing(false);
                }}
              >
                {t("profile.cancel")}
              </button>
            </div>
          </div>
        )}

        <p>{t("profile.text")}</p>
      </div>
    </section>
  );
}
