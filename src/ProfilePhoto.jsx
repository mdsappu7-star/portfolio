// src/ProfilePhoto.jsx
import { useState } from "react";

export default function ProfilePhoto() {
  const [failed, setFailed] = useState(false);
  return (
    <div className="photo-frame">
      <div className="photo">
        {failed ? "ADD YOUR PROFILE PHOTO" : (
          <img src="/assets/profile.jpg" alt="Mohammed Afsal" onError={() => setFailed(true)} />
        )}
      </div>
    </div>
  );
}