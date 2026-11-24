declare module "swiper" { // Continues the current program step.
  interface SwiperModule { // Defines swiper module, a named data shape or group of allowed values.
    name: string; // Declares name with type string.
  } // Closes the current function, condition, or object.

  export const Autoplay: SwiperModule; // Creates autoplay so the next steps can use this value.
  export const FreeMode: SwiperModule; // Creates free mode so the next steps can use this value.
  export const Navigation: SwiperModule; // Creates navigation so the next steps can use this value.
  export const Pagination: SwiperModule; // Creates pagination so the next steps can use this value.
  export const Thumbs: SwiperModule; // Creates thumbs so the next steps can use this value.
} // Closes the current function, condition, or object.
