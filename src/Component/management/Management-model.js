import React, { useState } from "react";
import { Button, Modal } from "semantic-ui-react";
import { authAxios } from "../../config/axios-config";
import useAxios from "../../lib/use-axios";
import checkmark from "../../../src/Assats/icon/checkmark.png";
import checkmark2 from "../../../src/Assats/icon/checkmark.svg";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function exampleReducer(state, action) {
  switch (action.type) {
    case "OPEN_MODAL":
      return { open: true, dimmer: action.dimmer };
    case "CLOSE_MODAL":
      return { open: false };
    default:
      throw new Error();
  }
}
function ManagementModal({
  text,
  title,
  content,
  placeholderar,
  placeholderen,
  upload,
  icon,
  endpont,
  reload,
}) {
  const [state, dispatch] = React.useReducer(exampleReducer, {
    open: false,
    dimmer: undefined,
  });
  const { open, dimmer } = state;

  const { run, isLoading, isError, error, data } = useAxios({ data: [] });

  const [err, setEror] = useState(false);
  const [Checkar, setCheckar] = useState(false);

  const [photoname, setPhotoname] = useState(null);
  const [photo, setPhoto] = useState(null);

  const [titar, setTitelAr] = useState("");
  const [titen, setTitelEn] = useState("");

  const isItAllArabic = (s) =>
    !/[^\u0600-\u06FF\u0020-\u0040\u005B-\u0060\u007B-\u007E]/.test(s);

  const imgCheker = (img) =>
    /\.(jpg|jpeg|png|gif|tiff|psd|esp|ai|raw)$/.test(img);

  const success = () =>
    toast.success(`  تم ${content}   `, {
      position: "top-center",
      autoClose: 2000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
    });

  const handelsumbit = () => {
    const formData = new FormData();
    formData.append("name_ar", titar);
    formData.append("name_en", titen);
    formData.append("image", photo);

    run(authAxios.post(endpont, formData))
      .then(() => {
        success();
        dispatch({ type: "CLOSE_MODAL" });
        reload();
        setPhoto(null);
        setPhotoname(null);
        setEror(false);
      })
      .catch((err) => {
        const message = err.errors[0].message;
        if (message === "Category already exist" || "City already exists") {
          setEror(true);
        }
      });
  };

  return (
    <div className=" ">
      <ToastContainer />
      <Modal
        dimmer={dimmer}
        closeIcon
        open={open}
        onClose={() =>
          dispatch(
            { type: "CLOSE_MODAL" },
            reload(),
            setPhotoname(null),
            setPhoto(null),
            setEror(false)
          )
        }
        className="w-96 h-auto   "
        trigger={
          <button
            onClick={() => dispatch({ type: "OPEN_MODAL", dimmer: "blurring" })}
            className="bg-maincolor/10 w-80 h-36 text-maincolor rounded-2xl border-maincolor shadow-md border-dashed border-2 text-lg mb-8"
          >
            {text}
          </button>
        }
      >
        <Modal.Content>
          <p className="text-2xl text-center mx-auto w-80 ">{title}</p>
          <p className="text-center text-deltext  font-bold py-1  ">
            {err ? "هذا الاسم موجود بالفعل " : ""}
          </p>
          <p className="text-center text-deltext  font-bold py-1  ">
            {titen.length < 5
              ? "يجب أن تكتب أكثر من أربعة أحرف وأن تدرج صورة"
              : titar.length < 5
              ? "يجب أن تكتب أكثر من أربعة أحرف وأن تدرج صورة"
              : photoname === null
              ? "يجب أن تكتب أكثر من أربعة أحرف وأن تدرج صورة"
              : isItAllArabic(titen)
              ? " تحقق من إدخال البيانات باللغة المطلوبة أو المناسبة"
              : !isItAllArabic(titar)
              ? " تحقق من إدخال البيانات باللغة المطلوبة أو المناسبة"
              : imgCheker(photoname)
              ? " "
              : "تحقق من أدراج ملف من نوع صورة "}

            {/* {imgCheker(photoname) ? "" : "تحقق من أدراج ملف من نوع صورة "} */}
          </p>
          {/* <p className="text-center text-deltext  font-bold py-1  ">
            {!isItAllArabic(titar)
              ? " تحقق من إدخال البيانات باللغة المطلوبة أو المناسبة
              : isItAllArabic(titen)
              ? " تحقق من إدخال البيانات باللغة المطلوبة أو المناسبة
              : ""}
          </p>
          <p className="text-center text-deltext  font-bold py-1  ">
            {err ? "هذا الاسم موجود بالفعل " : ""}
          </p>
          <p className="text-center text-deltext  font-bold  py-1 ">
            {titen.length < 5
              ? "يجب أن تكتب أكثر من أربعة أحرف وأن تدرج صورة"
              : titar.length < 5
              ? "يجب أن تكتب أكثر من أربعة أحرف وأن تدرج صورة"
              : photoname === null
              ? "يجب أن تكتب أكثر من أربعة أحرف وأن تدرج صورة"
              : ""}
          </p> */}
          <input
            onChange={(e) => setTitelAr(e.target.value)}
            className="mx-auto w-80 h-18 flex justify-center text-right my-8 h-14 bg-[#16498614] border-b-2 border-[#878787]  hover:border-[#4B3869] focus:outline-none p-2"
            type="text"
            placeholder={placeholderar}
          />
          <input
            onChange={(e) => setTitelEn(e.target.value)}
            className="mx-auto w-80 h-18 flex justify-center  my-8 h-14 bg-[#16498614] border-b-2 border-[#878787]  hover:border-[#4B3869] focus:outline-none p-2"
            type="text"
            placeholder={placeholderen}
          />
          <label className="mx-auto w-80 h-12  flex flex-row-reverse justify-between p-2.5  border-maincolor border-2 rounded-lg">
            <p className="break-all overflow-hidden">
              {photoname ? photoname : upload}
            </p>
            <img
              className="mr-2"
              src={photoname ? checkmark2 : icon}
              alt="icon"
            />
            <input
              onChange={(e) => {
                setPhoto(e.target.files[0]);
                setPhotoname(e.target.files[0].name);
              }}
              className="hidden"
              type="file"
            />
          </label>
        </Modal.Content>
        <Modal.Actions className="border-0 bg-white p-0 m-0">
          <Button
            onClick={
              titen.length < 5
                ? ""
                : titar.length < 5
                ? ""
                : photoname === null
                ? ""
                : isItAllArabic(titen)
                ? ""
                : !isItAllArabic(titar)
                ? ""
                : imgCheker(photoname)
                ? handelsumbit
                : ""
            }
            className={` " w-80 h-12 mb-8 mx-auto flex justify-center text-white rounded-lg   ${
              titar &&
              titen &&
              photo &&
              !isItAllArabic(titen) &&
              isItAllArabic(titar) &&
              imgCheker(photoname)
                ? "bg-maincolor text-white hover:bg-maincolor/90 "
                : " bg-maincolor/50 text-black "
            } "`}
            content={content}
            loading={isLoading}
          />
        </Modal.Actions>
      </Modal>
    </div>
  );
}

export default ManagementModal;
