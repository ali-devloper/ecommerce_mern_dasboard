import { NavLink, useNavigate } from "react-router-dom";
const Nav = () => { 
  // const isAuthed = !!localStorage.getItem('user');
  const isAuthed = localStorage.getItem('user');
  const navigate = useNavigate();

  const logout = ()=>{
    localStorage.clear();
    navigate('/signup')

  }
  
  return (
    <>
    {
isAuthed ? 
      <ul className="bg-blue-300 p-3">
        <li><NavLink to="/" className="nav-link">Home</NavLink></li>
        <li><NavLink to="/products"className="nav-link" >Products</NavLink></li>
        <li><NavLink to="/addProduct"className="nav-link">Add Product</NavLink></li>
        <li><NavLink to="/updateProduct"className="nav-link">Update Product</NavLink></li>
        <li> <NavLink onClick={logout} to="/signup"className="nav-link">Logout({JSON.parse(isAuthed).name})</NavLink></li>
        </ul>
        :
    <ul className="bg-blue-300 p-3 justify-content-end">
        <li><NavLink to="/signup"className="nav-link">Sign up</NavLink> </li>
        <li><NavLink to="/login"className="nav-link">Login</NavLink></li>
      </ul>
}
    </>
  );
};

export default Nav;
 