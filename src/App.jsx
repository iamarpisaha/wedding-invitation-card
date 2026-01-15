import { useEffect, useState } from "react";
import Loader from "./components/Loader";
import Hero from "./components/Hero";
import Location from "./components/Location";
import Footer from "./components/Footer";
import FloatingPetals from "./components/FloatingPetals";
import ScrollIndicator from "./components/ScrollIndicator";
import InvitationCard from "./components/InvitationCard";
import CoupleImage from "./components/CoupleImage";
import "./App.css";

function App() {
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    const onPageLoad = () => {
      console.log("Page and all resources are fully loaded!");
      setIsLoading(false);
    };

    // Check if the page has already loaded (e.g., if the script runs after the load event)
    if (document.readyState === "complete") {
      onPageLoad();
    } else {
      // Add event listener for the 'load' event
      window.addEventListener("load", onPageLoad);
    }

    // Cleanup function to remove the event listener when the component unmounts
    return () => {
      window.removeEventListener("load", onPageLoad);
    };
  }, []);

  return (
    <>
      {isLoading ? (
        <Loader />
      ) : (
        <>
          <FloatingPetals />
          <ScrollIndicator />
          <Hero />
          <CoupleImage />
          <InvitationCard />
          <Location />
          <Footer />
        </>
      )}
    </>
  );
}

export default App;
