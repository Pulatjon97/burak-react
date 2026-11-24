import { useState, type ChangeEvent, type FormEvent } from "react"; // Brings a module or named value into this file so the code can use it.
import { Box } from "@mui/material"; // Brings a module or named value into this file so the code can use it.
import CloudDownloadIcon from "@mui/icons-material/CloudDownload"; // Brings a module or named value into this file so the code can use it.
import Button from "@mui/material/Button"; // Brings a module or named value into this file so the code can use it.
import type { MemberProfile } from "./profile"; // Brings a module or named value into this file so the code can use it.

type SettingsProps = { // Defines settings props, a named data shape or group of allowed values.
  profile: MemberProfile; // Sets profile to MemberProfile.
  onSave: (profile: MemberProfile) => void; // Sets on save to (profile: MemberProfile) => void.
}; // Closes the current function, condition, or object.

export function Settings({ profile, onSave }: SettingsProps) { // Defines settings; other code calls it to run this step.
  const [form, setForm] = useState(profile); // Stores a React value and the function that updates it; changing it redraws the screen.
  const [saved, setSaved] = useState(false); // Stores a React value and the function that updates it; changing it redraws the screen.

  const handleFieldChange = ( // Defines an event handler that responds to field change.
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>, // Sets event to ChangeEvent<HTMLInputElement | HTMLTextAre.
  ) => { // Sets the value used by the following code.
    const { name, value } = event.currentTarget; // Sets the value used by the following code.
    setForm((current) => ({ ...current, [name]: value })); // Updates React state so the screen can redraw with the new value.
    setSaved(false); // Updates React state so the screen can redraw with the new value.
  }; // Closes the current function, condition, or object.

  const handleImageChange = (event: ChangeEvent<HTMLInputElement>) => { // Defines an event handler that responds to image change.
    const file = event.currentTarget.files?.[0]; // Creates file so the next steps can use this value.
    if (!file || !["image/jpeg", "image/png"].includes(file.type)) return; // Checks this condition and enters the next block when it is true.

    const reader = new FileReader(); // Creates reader so the next steps can use this value.
    reader.onload = () => { // Sets the value used by the following code.
      if (typeof reader.result === "string") { // Checks this condition and enters the next block when it is true.
        setForm((current) => ({ ...current, image: reader.result as string })); // Updates React state so the screen can redraw with the new value.
        setSaved(false); // Updates React state so the screen can redraw with the new value.
      } // Closes the current function, condition, or object.
    }; // Closes the current function, condition, or object.
    reader.readAsDataURL(file); // Continues the current program step.
  }; // Closes the current function, condition, or object.

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => { // Defines an event handler that responds to submit.
    event.preventDefault(); // Continues the current program step.
    onSave(form); // Continues the current program step.
    setSaved(true); // Updates React state so the screen can redraw with the new value.
  }; // Closes the current function, condition, or object.

  return ( // Sends this value back to the function caller.
    <Box /* Creates a styled layout container. */ component="form" /* Chooses the underlying HTML element. */ className={"settings"} /* Applies the CSS class used to style this element. */ onSubmit={handleSubmit} /* Runs this handler when the form is submitted. */>
      <Box /* Creates a styled layout container. */ className={"member-media-frame"} /* Applies the CSS class used to style this element. */>
        <img /* Shows an image. */ src={form.image} /* Chooses the image source. */ className={"mb-image"} /* Applies the CSS class used to style this element. */ alt="Member profile preview" /* Describes the image for screen readers. */ />
        <div /* Groups page content. */ className={"media-change-box"} /* Applies the CSS class used to style this element. */>
          <span /* Groups a short piece of text. */>Upload image {/* Shows this text to the user: Upload image */}</span /* Closes span after its child content. */>
          <p /* Shows paragraph text. */>JPG, JPEG, PNG formats only! {/* Shows this text to the user: JPG, JPEG, PNG formats only! */}</p /* Closes p after its child content. */>
          <div /* Groups page content. */ className={"up-del-box"} /* Applies the CSS class used to style this element. */>
            <Button /* Creates a clickable button. */ component="label" /* Chooses the underlying HTML element. */>
              <CloudDownloadIcon /* Creates cloud download icon for this part of the page. */ />
              <input /* Creates an input field. */
                type="file" /* Chooses the kind of input or element. */
                accept="image/jpeg,image/png" /* Sets accept for this component. */
                onChange={handleImageChange} /* Runs this handler when the input changes. */
                hidden /* Sets hidden for this component. */
              />
            </Button /* Closes button after its child content. */>
          </div /* Closes div after its child content. */>
        </div /* Closes div after its child content. */>
      </Box /* Closes box after its child content. */>
      <Box /* Creates a styled layout container. */ className={"input-frame"} /* Applies the CSS class used to style this element. */>
        <div /* Groups page content. */ className={"long-input"} /* Applies the CSS class used to style this element. */>
          <label /* Names a form input. */ className={"spec-label"} /* Applies the CSS class used to style this element. */>Username {/* Shows this text to the user: Username */}</label /* Closes label after its child content. */>
          <input /* Creates an input field. */
            className={"spec-input mb-nick"} /* Applies the CSS class used to style this element. */
            type="text" /* Chooses the kind of input or element. */
            placeholder="Username" /* Sets placeholder for this component. */
            value={form.name} /* Sets the value shown or submitted by this control. */
            onChange={handleFieldChange} /* Runs this handler when the input changes. */
            name="memberNick" /* Sets name for this component. */
          />
        </div /* Closes div after its child content. */>
      </Box /* Closes box after its child content. */>
      <Box /* Creates a styled layout container. */ className={"input-frame"} /* Applies the CSS class used to style this element. */>
        <div /* Groups page content. */ className={"short-input"} /* Applies the CSS class used to style this element. */>
          <label /* Names a form input. */ className={"spec-label"} /* Applies the CSS class used to style this element. */>Phone {/* Shows this text to the user: Phone */}</label /* Closes label after its child content. */>
          <input /* Creates an input field. */
            className={"spec-input mb-phone"} /* Applies the CSS class used to style this element. */
            type="text" /* Chooses the kind of input or element. */
            placeholder="Phone" /* Sets placeholder for this component. */
            value={form.phone} /* Sets the value shown or submitted by this control. */
            onChange={handleFieldChange} /* Runs this handler when the input changes. */
            name="memberPhone" /* Sets name for this component. */
          />
        </div /* Closes div after its child content. */>
        <div /* Groups page content. */ className={"short-input"} /* Applies the CSS class used to style this element. */>
          <label /* Names a form input. */ className={"spec-label"} /* Applies the CSS class used to style this element. */>Address {/* Shows this text to the user: Address */}</label /* Closes label after its child content. */>
          <input /* Creates an input field. */
            className={"spec-input  mb-address"} /* Applies the CSS class used to style this element. */
            type="text" /* Chooses the kind of input or element. */
            placeholder="Address" /* Sets placeholder for this component. */
            value={form.address} /* Sets the value shown or submitted by this control. */
            onChange={handleFieldChange} /* Runs this handler when the input changes. */
            name="memberAddress" /* Sets name for this component. */
          />
        </div /* Closes div after its child content. */>
      </Box /* Closes box after its child content. */>
      <Box /* Creates a styled layout container. */ className={"input-frame"} /* Applies the CSS class used to style this element. */>
        <div /* Groups page content. */ className={"long-input"} /* Applies the CSS class used to style this element. */>
          <label /* Names a form input. */ className={"spec-label"} /* Applies the CSS class used to style this element. */>Description {/* Shows this text to the user: Description */}</label /* Closes label after its child content. */>
          <textarea /* Creates textarea for this part of the page. */
            className={"spec-textarea mb-description"} /* Applies the CSS class used to style this element. */
            placeholder="Description" /* Sets placeholder for this component. */
            value={form.description} /* Sets the value shown or submitted by this control. */
            onChange={handleFieldChange} /* Runs this handler when the input changes. */
            name="memberDesc" /* Sets name for this component. */
          />
        </div /* Closes div after its child content. */>
      </Box /* Closes box after its child content. */>
      <Box /* Creates a styled layout container. */ className={"save-box"} /* Applies the CSS class used to style this element. */>
        <Button /* Creates a clickable button. */ type="submit" /* Chooses the kind of input or element. */ variant={"contained"} /* Chooses the visual style of the control. */>
          {saved ? "Saved" : "Save"}
        </Button /* Closes button after its child content. */>
      </Box /* Closes box after its child content. */>
    </Box /* Closes box after its child content. */>
  ); // Closes the current expression or group.
} // Closes the current function, condition, or object.
