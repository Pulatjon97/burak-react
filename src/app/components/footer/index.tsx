// Starts the React app footer and displays restaurant description, quick links, and contact info.
import React from "react"; // React core library for JSX.
import { Box, Container, Stack } from "@mui/material"; // Material UI layout components.
import { Link } from "react-router-dom"; // React Router navigation link.
import styled from "styled-components"; // Styled components for styled footer container.

// Styled wrapper for the site-wide footer.
const Footers = styled.div`
  width: 100%; // Spans full width of the viewport.
  height: 590px; // Fixed height of 590px for footer container.
  display: flex; // Flexbox container.
  background: #343434; // Dark charcoal brand background color.
  background-size: cover; // Background sizing cover.
`;

// Renders the global footer component.
export default function Footer() {
  const authMember = null; // Local reference to member session for showing orders link.

  return (
    <Footers>
      {" "}
      {/* Dark full-width wrapper */}
      <Container>
        {" "}
        {/* Centered constrained layout */}
        <Stack direction={"row"} sx={{ mt: "94px" }}>
          {" "}
          {/* Top content row with columns */}
          <Stack direction={"column"} style={{ width: "340px" }}>
            {" "}
            {/* Column 1: Brand and mission */}
            <Box>
              <img width={"100px"} src={"/icons/burak.svg"} alt="Burak Logo" />{" "}
              {/* Brand logo */}
            </Box>
            <Box className={"foot-desc-txt"}>
              {" "}
              {/* Brand description narrative */}
              Focusing on the gourmet Turkish breakfast as well as the youth
              society, CZN Burak Gurme aims to bring Turkish cuisine back. CZN
              Burak Gurme creates an illusion with its cuisine.
            </Box>
            <Box className="sns-context">
              {" "}
              {/* Social media icon links */}
              <img src={"/icons/facebook.svg"} alt="Facebook" />
              <img src={"/icons/twitter.svg"} alt="Twitter" />
              <img src={"/icons/instagram.svg"} alt="Instagram" />
              <img src={"/icons/youtube.svg"} alt="YouTube" />
            </Box>
          </Stack>
          <Stack sx={{ ml: "288px" }} direction={"row"}>
            {" "}
            {/* Right columns: Navigation links and address */}
            <Stack>
              {" "}
              {/* Column 2: Sections and quick navigation */}
              <Box>
                <Box className={"foot-category-title"}>Bo'limlar</Box>{" "}
                {/* Section category header */}
                <Box className={"foot-category-link"}>
                  <Link to="/">Home</Link> {/* Link to Home */}
                  <Link to="/products">Products</Link> {/* Link to Products */}
                  {authMember && <Link to="/orders">Orders</Link>}{" "}
                  {/* Conditional Orders link */}
                  <Link to="/help">Help</Link> {/* Link to Help */}
                </Box>
              </Box>
            </Stack>
            <Stack sx={{ ml: "100px" }}>
              {" "}
              {/* Column 3: Contact details and operating hours */}
              <Box>
                <Box className={"foot-category-title"}>Find us</Box>{" "}
                {/* Contact header */}
                <Box
                  sx={{
                    mt: "20px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                  className={"foot-category-link"}
                >
                  <Box sx={{ flexDirection: "row" }} className={"find-us"}>
                    <span>L.</span> {/* Location prefix */}
                    <div>Downtown, Dubai</div> {/* Restaurant address */}
                  </Box>
                  <Box className={"find-us"}>
                    <span>P.</span> {/* Phone prefix */}
                    <div>+971 4 554 7777</div> {/* Contact phone number */}
                  </Box>
                  <Box className={"find-us"}>
                    <span>E.</span> {/* Email prefix */}
                    <div>devexuz@gmail.com</div> {/* Contact email */}
                  </Box>
                  <Box className={"find-us"}>
                    <span>H.</span> {/* Hours prefix */}
                    <div>Visit 24 hours</div> {/* Operating schedule */}
                  </Box>
                </Box>
              </Box>
            </Stack>
          </Stack>
        </Stack>
        {/* Horizontal divider line separating main footer content from copyright */}
        <Stack
          style={{ border: "1px solid #C5C8C9", width: "100%", opacity: "0.2" }}
          sx={{ mt: "80px" }}
        ></Stack>
        {/* Copyright notice */}
        <Stack className={"copyright-txt"}>
          © Copyright Devex Global, All rights reserved.
        </Stack>
      </Container>
    </Footers>
  );
}
