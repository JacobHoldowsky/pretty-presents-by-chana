import React from "react";
import { useParams } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Home from "../pages/Home";
import NotFound from "../pages/NotFound";
import Ribbon from "./Ribbon";
import BlackLabel from "./BlackLabel";
import { RibbonGiftBox, RibbonGold, RibbonPhoto } from "./RibbonVariants";
import { DesignSwitcher } from "./shared";
import "./designs.css";

function DesignPage() {
  const { id } = useParams();
  let body;
  if (id === "atelier")
    body = (
      <>
        <Header />
        <Home />
        <Footer />
      </>
    );
  else if (id === "ribbon") body = <Ribbon />;
  else if (id === "black-label") body = <BlackLabel />;
  else if (id === "ribbon-gift-box") body = <RibbonGiftBox />;
  else if (id === "ribbon-gold") body = <RibbonGold />;
  else if (id === "ribbon-photo") body = <RibbonPhoto />;
  else
    return (
      <>
        <Header />
        <NotFound />
        <Footer />
      </>
    );

  return (
    <>
      {body}
      <DesignSwitcher current={id} />
    </>
  );
}

export default DesignPage;
