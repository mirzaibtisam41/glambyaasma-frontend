import {useEffect, useState} from 'react';
import {useSelector, useDispatch} from 'react-redux';
import {toast} from 'sonner';
import {updateUser} from '../../redux/slices/authSlice';
import {useUpdateUserMutation} from '../../redux/api/authApi';

const Profile = () => {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.user.user);
  const [updateProfile] = useUpdateUserMutation();

  const [form, setForm] = useState({name: '', email: ''});

  useEffect(() => {
    if (user) setForm({name: user.name, email: user.email});
  }, [user]);

  const handleChange = (e) =>
    setForm({...form, [e.target.name]: e.target.value});

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const updated = await updateProfile(form).unwrap();
      dispatch(updateUser(updated));
      toast.success('Profile updated!');
    } catch {
      toast.error('Failed to update profile.');
    }
  };

  if (!user) return <p>Loading profile...</p>;

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Profile</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 max-w-md">
        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          className="border p-2"
          required
        />
        <input
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          type="email"
          className="border p-2"
          required
        />
        <button type="submit" className="bg-blue-600 text-white px-4 py-2">
          Update Profile
        </button>
      </form>
    </div>
  );
};

export default Profile;
