import { useSceneMotion } from "../controllers/useSceneMotion";
import { Routes, Route, useLocation } from "react-router-dom";
import { useLayoutEffect } from "react";
import { paths, Header, Footer } from "../components/Navigation";
import { Preview } from "../components/Preview";
import { Cards } from "../components/Cards";
import { AI } from "../components/AI";
import { Home } from "../views/Home";
import { FAQ } from "../views/FAQ";
import { Pricing } from "../views/Pricing";
import { Dashboard } from "../views/Dashboard";
export function Site() {
  const path = useLocation().pathname;
  useSceneMotion(path);
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [path]);
  if (path.startsWith("/app")) return <Dashboard />;
  return (
    <div key={path} className="site">
      <Header />
      <Routes>
        {[
          <Home />,
          <>
            <Cards />
            <div className="frame">
              <Preview />
            </div>
          </>,
          <AI />,
          <Pricing />,
          <FAQ />,
        ].map((x, i) => (
          <Route key={i} path={paths[i]} element={x} />
        ))}
      </Routes>
      <Footer />{" "}
    </div>
  );
}
