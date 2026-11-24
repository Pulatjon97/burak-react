import React from "react"; // Brings a module or named value into this file so the code can use it.
import { Box, Stack } from "@mui/material"; // Brings a module or named value into this file so the code can use it.
import { Swiper, SwiperSlide } from "swiper/react"; // Brings a module or named value into this file so the code can use it.
import { Autoplay, Navigation, Pagination } from "swiper"; // Brings a module or named value into this file so the code can use it.
import "swiper/css"; // Brings a module or named value into this file so the code can use it.
import "swiper/css/pagination"; // Brings a module or named value into this file so the code can use it.
import { plans } from "../../../lib/data/plans"; // Brings a module or named value into this file so the code can use it.

export default function Events() { // Makes this the main value other files receive when they import this file.
  return ( // Sends this value back to the function caller.
    <div /* Groups page content. */ className={"events-frame"} /* Applies the CSS class used to style this element. */>
      <Stack /* Arranges its children in a row or column. */ className={"events-main"} /* Applies the CSS class used to style this element. */>
        <Box /* Creates a styled layout container. */ className={"events-text"} /* Applies the CSS class used to style this element. */>
          <span /* Groups a short piece of text. */ className={"category-title"} /* Applies the CSS class used to style this element. */>Events {/* Shows this text to the user: Events */}</span /* Closes span after its child content. */>
        </Box /* Closes box after its child content. */>

        <Swiper /* Creates a swipeable image gallery. */
          className="events-info" /* Applies the CSS class used to style this element. */
          modules={[Autoplay, Navigation, Pagination]} /* Sets modules for this component. */
          slidesPerView={"auto"} /* Sets slides per view for this component. */
          centeredSlides={true} /* Sets centered slides for this component. */
          spaceBetween={30} /* Sets space between for this component. */
          navigation={{
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
          }} /* Sets navigation for this component. */
          pagination={{
            el: ".swiper-pagination",
            clickable: true,
          }} /* Sets pagination for this component. */
          autoplay={{
            delay: 2000,
            disableOnInteraction: true,
          }} /* Sets autoplay for this component. */
        >
          {plans.map((value) => (
              <SwiperSlide /* Shows one gallery image. */ key={value.title} /* Gives this list item a stable identity for React. */ className={"events-info-frame"} /* Applies the CSS class used to style this element. */>
                <div /* Groups page content. */ className={"events-img"} /* Applies the CSS class used to style this element. */>
                  <img /* Shows an image. */
                    src={value.img} /* Chooses the image source. */
                    className="events-photo" /* Applies the CSS class used to style this element. */
                    alt={value.title} /* Describes the image for screen readers. */
                  />
                </div /* Closes div after its child content. */>
                <Box /* Creates a styled layout container. */ className={"events-desc"} /* Applies the CSS class used to style this element. */>
                  <Box /* Creates a styled layout container. */ className={"events-bott"} /* Applies the CSS class used to style this element. */>
                    <Box /* Creates a styled layout container. */ className={"bott-left"} /* Applies the CSS class used to style this element. */>
                      <div /* Groups page content. */ className={"event-title-speaker"} /* Applies the CSS class used to style this element. */>
                        <strong /* Creates strong for this part of the page. */>{value.title}</strong /* Closes strong after its child content. */>
                        <div /* Groups page content. */ className={"event-organizator"} /* Applies the CSS class used to style this element. */>
                          <img /* Shows an image. */ src="/icons/speaker.svg" /* Chooses the image source. */ alt="" /* Describes the image for screen readers. */ />
                          <p /* Shows paragraph text. */ className={"spec-text-author"} /* Applies the CSS class used to style this element. */>{value.author}</p /* Closes p after its child content. */>
                        </div /* Closes div after its child content. */>
                      </div /* Closes div after its child content. */>

                      <p /* Shows paragraph text. */ className={"text-desc"} /* Applies the CSS class used to style this element. */> {value.desc} </p /* Closes p after its child content. */>

                      <div /* Groups page content. */ className={"bott-info"} /* Applies the CSS class used to style this element. */>
                        <div /* Groups page content. */ className={"bott-info-main"} /* Applies the CSS class used to style this element. */>
                          <img /* Shows an image. */ src="/icons/calendar.svg" /* Chooses the image source. */ alt="" /* Describes the image for screen readers. */ />
                          {value.date}
                        </div /* Closes div after its child content. */>
                        <div /* Groups page content. */ className={"bott-info-main"} /* Applies the CSS class used to style this element. */>
                          <img /* Shows an image. */ src="/icons/location.svg" /* Chooses the image source. */ alt="" /* Describes the image for screen readers. */ />
                          {value.location}
                        </div /* Closes div after its child content. */>
                      </div /* Closes div after its child content. */>
                    </Box /* Closes box after its child content. */>
                  </Box /* Closes box after its child content. */>
                </Box /* Closes box after its child content. */>
              </SwiperSlide /* Closes swiper slide after its child content. */>
          ))}
        </Swiper /* Closes swiper after its child content. */>
        <Box /* Creates a styled layout container. */ className={"prev-next-frame"} /* Applies the CSS class used to style this element. */>
          <button /* Creates button for this part of the page. */
            type="button" /* Chooses the kind of input or element. */
            aria-label="Previous event" /* Gives assistive technology a clear name for this control. */
            className="swiper-button-prev" /* Applies the CSS class used to style this element. */
          >
            <img /* Shows an image. */ src="/icons/arrow-right.svg" /* Chooses the image source. */ alt="" /* Describes the image for screen readers. */ />
          </button /* Closes button after its child content. */>
          <div /* Groups page content. */ className={"dot-frame-pagination swiper-pagination"} /* Applies the CSS class used to style this element. */></div /* Closes div after its child content. */>
          <button /* Creates button for this part of the page. */
            type="button" /* Chooses the kind of input or element. */
            aria-label="Next event" /* Gives assistive technology a clear name for this control. */
            className="swiper-button-next" /* Applies the CSS class used to style this element. */
          >
            <img /* Shows an image. */
              src="/icons/arrow-right.svg" /* Chooses the image source. */
              alt="" /* Describes the image for screen readers. */
              style={{ transform: "rotate(180deg)" }} /* Sets style for this component. */
            />
          </button /* Closes button after its child content. */>
        </Box /* Closes box after its child content. */>
      </Stack /* Closes stack after its child content. */>
    </div /* Closes div after its child content. */>
  ); // Closes the current expression or group.
} // Closes the current function, condition, or object.
