import Navbar from "./Navbar";

const Layout = ({ children }) => (
  <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(6,182,212,0.18),_transparent_30%),linear-gradient(180deg,_#020617_0%,_#0f172a_100%)]">
    <Navbar />
    <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
  </div>
);

export default Layout;

