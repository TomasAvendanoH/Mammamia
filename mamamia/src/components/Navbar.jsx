const Navbar = () => {
  const total = 0;
  const token = false;

  return (
    <nav className="navbar navbar-dark bg-dark px-3 gap-2">
      <button className="btn btn-outline-light">🍕 Home</button>
      {token ? (
        <>
          <button className="btn btn-outline-light">🔓 Profile</button>
          <button className="btn btn-outline-light">🔒 Logout</button>
        </>
      ) : (
        <>
          <button className="btn btn-outline-light">🔐 Login</button>
          <button className="btn btn-outline-light">🔐 Register</button>
        </>
      )}
      <button className="btn btn-outline-light ms-auto">
        🛒 Total: ${total.toLocaleString("es-CL")}
      </button>
    </nav>
  );
};

export default Navbar;
