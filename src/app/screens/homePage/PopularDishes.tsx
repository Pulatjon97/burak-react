// Builds the PopularDishes showcase section displaying top-viewed dishes with photo overlays.
import React from "react"; // React library for component markup.
import { Box, Container, Stack } from "@mui/material"; // Material UI layout primitives.
import Card from "@mui/joy/Card"; // Joy UI Card container.
import CardContent from "@mui/joy/CardContent"; // Joy UI card content container.
import CardCover from "@mui/joy/CardCover"; // Joy UI card background media cover.
import CardOverflow from "@mui/joy/CardOverflow"; // Joy UI overflow content container.
import Typography from "@mui/joy/Typography"; // Joy UI typography text styling.
import { CssVarsProvider } from "@mui/joy/styles"; // Joy UI theme variable scope provider.
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined"; // Description note icon.
import VisibilityIcon from "@mui/icons-material/Visibility"; // Eye view counter icon.

import { useSelector } from "react-redux"; // Hook to extract state from Redux store.
import { createSelector } from "reselect"; // Reselect memoization helper.
import { retrievePopularDishes } from "./selector"; // Selector extracting popular dishes.
import { serverApi } from "../../../lib/config"; // Root backend API address.
import { Product } from "../../../lib/types/product"; // Product entity interface.

/** REDUX SELECTOR MEMOIZER */
const popularDishesRetriever = createSelector(
  retrievePopularDishes,
  (popularDishes) => ({ popularDishes }), // Wraps array in memoized object.
);

// Displays top-rated and most viewed dishes with background cover images.
export default function PopularDishes() {
  const { popularDishes } = useSelector(popularDishesRetriever); // Reads popular dishes from Redux.

  return (
    <div className="popular-dishes-frame">
      {" "}
      {/* Container frame */}
      <Container>
        {" "}
        {/* Constrained width */}
        <Stack className="popular-section">
          {" "}
          {/* Vertical stack layout */}
          <Box className="category-title">Popular Dishes</Box>{" "}
          {/* Section heading */}
          <Stack className="cards-frame">
            {" "}
            {/* Horizontal flex container holding dish cards */}
            {popularDishes.length !== 0 ? (
              popularDishes.map((product: Product) => {
                // Resolves absolute or relative backend image URL.
                const imagePath = product.productImages?.[0]
                  ? `${serverApi}/${product.productImages[0]}`
                  : "";

                return (
                  <CssVarsProvider key={product._id}>
                    {" "}
                    {/* Provides Joy UI styling to card */}
                    <Card className={"card"}>
                      {" "}
                      {/* Card container */}
                      {/* Background dish photograph */}
                      <CardCover>
                        <img src={imagePath} alt={product.productName} />
                      </CardCover>
                      {/* Semi-transparent dark gradient cover overlay for readability */}
                      <CardCover className="card-cover" />
                      {/* Dish title and view count placed at bottom of card */}
                      <CardContent sx={{ justifyContent: "flex-end" }}>
                        <Stack
                          direction="row"
                          sx={{
                            justifyContent: "space-between",
                            alignItems: "center",
                          }}
                        >
                          {/* Dish name heading */}
                          <Typography
                            level="h2"
                            fontSize="lg"
                            textColor="#fff"
                            mb={1}
                          >
                            {product.productName}
                          </Typography>

                          {/* View count indicator */}
                          <Typography
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              color: "neutral.300",
                              fontWeight: "md",
                            }}
                          >
                            {product.productViews ?? 0}
                            <VisibilityIcon
                              sx={{ fontSize: 25, marginLeft: "5px" }}
                            />
                          </Typography>
                        </Stack>
                      </CardContent>
                      {/* Bottom card footer displaying short dish description */}
                      <CardOverflow
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: 1.5,
                          py: 1.5,
                          px: "var(--Card-padding)",
                          borderTop: "1px solid",
                          height: "60px",
                        }}
                      >
                        <Typography
                          startDecorator={<DescriptionOutlinedIcon />}
                          textColor="neutral.300"
                        >
                          {product.productDesc}
                        </Typography>
                      </CardOverflow>
                    </Card>
                  </CssVarsProvider>
                );
              })
            ) : (
              <Box className="no-data">
                {" "}
                {/* Fallback message when catalog is empty */}
                Popular products are not available!
              </Box>
            )}
          </Stack>
        </Stack>
      </Container>
    </div>
  );
}
