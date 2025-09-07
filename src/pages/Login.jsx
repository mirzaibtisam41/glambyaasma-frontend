import {useState} from 'react';
import {useLoginMutation} from '../redux/api/authApi';
import {useNavigate} from 'react-router-dom';
import {toast} from 'sonner';
import {useDispatch} from 'react-redux';
import {setUser} from '../redux/slices/authSlice';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [login, {isLoading}] = useLoginMutation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      toast.error('Please fill all fields!');
      return;
    }

    try {
      const res = await login({email, password}).unwrap();

      dispatch(setUser(res.user));

      toast.success('Login successful!');
      navigate('/dashboard/products');
    } catch (err) {
      toast.error(err?.data?.message || 'Login failed!');
    }
  };

  return (
    <section className="section-space">
      <div className="container">
        <div className="my-account-item-wrap">
          <h3 className="title">Login</h3>
          <div className="my-account-form">
            <form onSubmit={handleSubmit}>
              <div className="form-group mb-6">
                <label htmlFor="login_username">
                  Username or Email Address <sup>*</sup>
                </label>
                <input
                  type="email"
                  id="login_username"
                  className="form-control"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="form-group mb-6">
                <label htmlFor="login_pwsd">
                  Password <sup>*</sup>
                </label>
                <input
                  type="password"
                  id="login_pwsd"
                  className="form-control"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              <div className="form-group d-flex align-items-center mb-14">
                <button type="submit" className="btn" disabled={isLoading}>
                  {isLoading ? 'Logging in...' : 'Login'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Login;
