import Hero from "./components/sections/Hero/hero";
import { About, Contact, Experience, Expertise, Projects } from "./components/editorial";
export default function Home() {
  return <main id="main"><Hero /><Projects /><Expertise /><Experience /><About /><Contact /></main>;
}
