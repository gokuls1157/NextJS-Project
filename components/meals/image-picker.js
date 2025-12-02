"use client";

import Image from "next/image";
import classes from "./image-picker.module.css";
import { useRef, useState } from "react";

export default function ImagePicker({ label, name }) {
  const inputRef = useRef();
  const [pickedImg, setPickedImg] = useState();
  const handleInput = () => {
    inputRef.current.click();
  };
  const handleImageChange = (event) => {
    const file = event.target.files[0];
    if (!file) {
      setPickedImg(null);
      return;
    }
    const fileReader = new FileReader();
    fileReader.onload = () => {
      setPickedImg(fileReader.result);
    };
    fileReader.readAsDataURL(file);
  };
  return (
    <div className={classes.picker}>
      <label htmlFor={name}>{label}</label>
      <div className={classes.controls}>
        <input
          className={classes.input}
          id={name}
          type="file"
          accept="image/png, image/jpeg"
          name={name}
          ref={inputRef}
          onChange={handleImageChange}
          required
        />
        <div className={classes.preview}>
          {!pickedImg && <p>No image picked yet.</p>}
          {pickedImg && (
            <Image src={pickedImg} alt={"The img selected by the user"} fill />
          )}
        </div>
      </div>
      <button type="button" className={classes.button} onClick={handleInput}>
        Choose image
      </button>
    </div>
  );
}
