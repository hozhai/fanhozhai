import { Loading } from "solid-js";
import { Router } from "./router";
import "./App.css";
import Navbar from "./components/Navbar";
import LoadingSection from "./components/sections/Loading";

import "@fontsource/instrument-serif";
import "@fontsource-variable/atkinson-hyperlegible-next";
import "@fontsource/iosevka";
import "@fontsource/long-cang";

export default function App() {
  return (
    <Router>
      {(props) => (
        <>
          <Navbar />
          <Loading fallback={<LoadingSection />}>{props.children}</Loading>
        </>
      )}
    </Router>
  );
}
