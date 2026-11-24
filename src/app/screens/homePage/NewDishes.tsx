// Builds the NewDishes screen section featuring newly added food items with badges and prices.
import React from "react"; // React library for JSX rendering.
import { Box, Container, Stack } from "@mui/material"; // Material UI layout components.
import AspectRatio from "@mui/joy/AspectRatio"; // Joy UI component maintaining 1:1 image aspect ratio.
import Card from "@mui/joy/Card"; // Joy UI card wrapper.
import CardOverflow from "@mui/joy/CardOverflow"; // Joy UI overflow section for header/footer.
import Typography from "@mui/joy/Typography"; // Joy UI typography text component.
import { CssVarsProvider } from "@mui/joy/styles"; // Joy UI CSS variables provider.
import VisibilityIcon from "@mui/icons-material/Visibility"; // View count icon.
import Divider from "../../components/divider"; // Custom divider component.

import { useSelector } from "react-redux"; // Hook to access Redux store state.
import { createSelector } from "reselect"; // Reselect memoization utility.
import { retrieveNewDishes } from "./selector"; // Selector extracting newest dishes.
import { serverApi } from "../../../lib/config"; // Backend root API address.
import { Product } from "../../../lib/types/product"; // Product entity interface.
import { ProductCollection } from "../../../lib/enums/product.enum"; // Product collection enum.

/** REDUX SELECTOR MEMOIZER */
const newDishesRetriever = createSelector(retrieveNewDishes, (newDishes) => ({
  newDishes, // Returns memoized object with newDishes array.
}));

// Renders the Fresh Menu card grid showcasing latest culinary additions.
export default function NewDishes() {
  const { newDishes } = useSelector(newDishesRetriever); // Reads new dishes from Redux state.

  return (
    <div className="new-products-frame">
      {" "}
      {/* Section wrapper */}
      <Container>
        {" "}
        {/* Constrained page container */}
        <Stack className="main">
          {" "}
          {/* Flex stack */}
          <Box className="category-title">Fresh Menu</Box>{" "}
          {/* Section heading */}
          <Stack className="cards-frame">
            {" "}
            {/* Grid container for product cards */}
            <CssVarsProvider>
              {newDishes.length !== 0 ? (
                newDishes.map((product: Product) => {
                  // Resolves image URL from backend.
                  const imagePath = product.productImages?.[0]
                    ? `${serverApi}/${product.productImages[0]}`
                    : "";
                  // Determines size or volume badge label.
                  const sizeVolume =
                    product.productCollection === ProductCollection.DRINK
                      ? product.productVolume
                        ? `${product.productVolume}l`
                        : ""
                      : product.productSize
                        ? `${product.productSize} size`
                        : "Normal size";

                  return (
                    <Card key={product._id} variant="outlined" className="card">
                      {" "}
                      {/* Outlined product card */}
                      <CardOverflow className="image-frame">
                        {" "}
                        {/* Top card photo frame */}
                        <Box className="product-sale">{sizeVolume}</Box>{" "}
                        {/* Size/volume badge tag */}
                        <AspectRatio ratio="1">
                          {" "}
                          {/* Enforces 1:1 square aspect ratio */}
                          <img src={imagePath} alt={product.productName} />{" "}
                          {/* Product photograph */}
                        </AspectRatio>
                      </CardOverflow>
                      <CardOverflow variant="soft" className="product-detail">
                        {" "}
                        {/* Bottom card details */}
                        <Stack className="info">
                          {" "}
                          {/* Flex container */}
                          <Stack direction="row">
                            {" "}
                            {/* Row displaying title, divider, and price */}
                            <Typography className="title">
                              {product.productName} {/* Food title */}
                            </Typography>
                            <Divider width="2" height="24" bg="#d9d9d9" />{" "}
                            {/* Vertical divider */}
                            <Typography className="price">
                              ${product.productPrice} {/* Product price */}
                            </Typography>
                          </Stack>
                          <Stack className="view-count">
                            {" "}
                            {/* View count counter row */}
                            <Typography className="views">
                              {product.productViews ?? 0} {/* Total views */}
                              <VisibilityIcon
                                sx={{ fontSize: 20, marginLeft: "5px" }}
                              />
                            </Typography>
                          </Stack>
                        </Stack>
                      </CardOverflow>
                    </Card>
                  );
                })
              ) : (
                <Box className="no-data">New dishes are not available!</Box> // Empty state message.
              )}
            </CssVarsProvider>
          </Stack>
        </Stack>
      </Container>
    </div>
  );
}
