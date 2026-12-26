import "./ProfilePage.css";

function ProfilePage({ user }) {
  if (!user) {
    return <p className="profile-message">Please sign in to view your profile.</p>;
  }

  return (
    <div className="profile-page">
      <div className="profile-card">
        <img
          src={user.image || "https://api.realworld.io/images/smiley-cyrus.jpeg"}
          alt={user.username}
          className="profile-avatar"
        />

        <h1>{user.username}</h1>

        <p>{user.bio || "No bio available."}</p>

        <p className="profile-email">{user.email}</p>
      </div>
    </div>
  );
}

export default ProfilePage;