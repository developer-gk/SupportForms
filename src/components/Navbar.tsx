import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav style={{ padding: '10px', borderBottom: '1px solid #ddd' }}>
      <Link to="/">Home</Link> | <Link to="/reports">Reports</Link>
    </nav>
  );
};

export default Navbar;
