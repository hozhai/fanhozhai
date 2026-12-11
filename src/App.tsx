import { Loading } from "solid-js";
import { Router } from "./router";
import "./App.css";
import Navbar from "./components/Navbar";

export default function App() {
  return (
    <Router>
      {(props) => (
        <>
          <Navbar />
          <Loading fallback={<main class="px-4 py-12">Loading…</main>}>
            {props.children}
          </Loading>
        </>
      )}
    </Router>
  );
}
