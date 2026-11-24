// Renders a configurable decorative divider bar with customizable width, height, and background.
import React from "react"; // React library for JSX rendering.
import styled from "styled-components"; // Styled components utility for dynamic CSS generation.

// Interface describing props accepted by the Divider component.
export interface IDividerProps {
  width?: string; // Optional width in pixels (e.g. "2" for a 2px vertical rule).
  height?: string; // Optional height in pixels (e.g. "64" for a 64px bar).
  bg?: string; // Optional background color code (e.g. "#E3C08D").
}

// Styled span tag calculating dimension and background color styles from props.
const DividerComponent = styled.span<IDividerProps>`
  display: flex; // Flex display.
  min-width: ${({ width }) =>
    `${width}px`}; // Sets min-width according to width prop.
  min-height: ${({ height }) =>
    `${height}px`}; // Sets min-height according to height prop.
  background: ${({ bg }) =>
    `${bg}`}; // Sets background color according to bg prop.
`;

// Functional component rendering the styled divider element.
function Divider(props: IDividerProps) {
  return <DividerComponent {...props} />; // Forwards width, height, and bg props to styled component.
}

export default Divider; // Exports reusable Divider component.
