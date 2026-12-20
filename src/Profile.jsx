import { Link } from 'react-router-dom'
import AvatarUpload from './Components/ProfilePic'
import './Profile.css'

function Profile() {
  return (
    <main>
      <h1>Profile</h1>
      <AvatarUpload size={96} />
      <Link to="/">Back to the library</Link>
    </main>
  )
}

export default Profile