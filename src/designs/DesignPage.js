import React from "react";
import { useParams } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Home from "../pages/Home";
import NotFound from "../pages/NotFound";
import Ribbon from "./Ribbon";
import BlackLabel from "./BlackLabel";
import { RibbonGiftBox, RibbonGold, RibbonPhoto } from "./RibbonVariants";
import { GoldGala, GoldOrbit, GoldSealed } from "./GoldVariants";
import { Cutout, Dial, Trail } from "./RoundFour";
import { BlendDay, BlendDuo, BlendNight } from "./RoundFive";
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
  else if (id === "gold-sealed") body = <GoldSealed />;
  else if (id === "gold-orbit") body = <GoldOrbit />;
  else if (id === "gold-gala") body = <GoldGala />;
  else if (id === "r4-dial") body = <Dial />;
  else if (id === "r4-cutout") body = <Cutout />;
  else if (id === "r4-trail") body = <Trail />;
  else if (id === "r5-day") body = <BlendDay />;
  else if (id === "r5-night") body = <BlendNight />;
  else if (id === "r5-duo") body = <BlendDuo />;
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
