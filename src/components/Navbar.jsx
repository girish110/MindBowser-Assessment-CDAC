import { Navbar as BsNavbar, Nav, Container } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <BsNavbar bg='dark' variant='dark' expand='lg'>
      <Container>
        <BsNavbar.Brand as={Link} to='/'>KnowledgeHub</BsNavbar.Brand>
        <BsNavbar.Toggle />
        <BsNavbar.Collapse>
          <Nav className='me-auto'>
            <Nav.Link as={Link} to='/'>Home</Nav.Link>
            {isAuthenticated() && (
              <><Nav.Link as={Link} to='/articles/new'>New Article</Nav.Link>
              <Nav.Link as={Link} to='/dashboard'>My Articles</Nav.Link></>
            )}
          </Nav>
          <Nav>
            {isAuthenticated() ? (
              <><Nav.Link disabled>Hi, {user?.username}</Nav.Link>
              <Nav.Link onClick={handleLogout}>Logout</Nav.Link></>
            ) : (
              <><Nav.Link as={Link} to='/login'>Login</Nav.Link>
              <Nav.Link as={Link} to='/register'>Register</Nav.Link></>
            )}
          </Nav>
        </BsNavbar.Collapse>
      </Container>
    </BsNavbar>
  );
}
