import Home from './Components/Home'
import Products from './Components/Products'
import Profile from './Components/Profile'
import Contact from './Components/Contact'
import About from './Components/About'
import { createBrowserRouter, RouterProvider, Link,Outlet } from 'react-router-dom'

async function fetchProducts() {
  const response = await fetch('https://api.github.com/users/shreyash-32');
  if (!response.ok) {
    throw new Error("Network response was not ok");
  }
  const data = await response.json();
  return data;
}


function Layout() {
return (
<div>
<header>
<h1>My Shop</h1>
<nav>
<Link to="/">Home</Link> |{" "}
<Link to="/products">Products</Link> |{" "}
<Link to="/about">About</Link> |{" "}
<Link to="/contact">Contact</Link> |
<Link to="/profile" prefetch="intent">Profile</Link>
</nav>
</header>

<main>
<Outlet /> {/* Child routes render here */}
</main>
<footer>
<p>© 2026 My Shop</p>
</footer>
</div>
);
}

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "/products", element: <Products /> },
      { path: "/about", element: <About /> },
      { path: "/profile", element: <Profile />, loader: fetchProducts },

      { path: "/contact", element: <Contact /> },
    ],
  },
])
const App = () => {
  return <RouterProvider router={router} /> 

}

export default App