import React from "react";
import { useLocation } from "react-router-dom";
import { whatsappLink } from "../data/site";
import { WhatsAppIcon } from "./Icons";

function WhatsAppFab() {
  const { pathname } = useLocation();
  if (pathname === "/checkout" || pathname === "/dashboard" || pathname.startsWith("/designs/")) return null;
  return (
    <a className="fab" href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label="Message Chana on WhatsApp">
      <WhatsAppIcon />
      <span>Ask Chana</span>
    </a>
  );
}

export default WhatsAppFab;
