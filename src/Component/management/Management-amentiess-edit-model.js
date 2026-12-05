import React, { useState, useEffect } from "react";
import { Button, Modal } from "semantic-ui-react";
import { authAxios, axios } from "../../config/axios-config";
import useAxios from "../../lib/use-axios";
import IconModel from "../common/IconModel";
import checkmark from "../../../src/Assats/icon/checkmark.svg";
import * as icons from "react-icons/fa";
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
function ManagementAmentiessEditModel({
  text,
  title,
  content,
  placeholderar,
  placeholderen,
  namevalar,
  namevalen,
  upload,
  icon,
  endpont,
  reload,
  logo,
}) {
  const [state, dispatch] = React.useReducer(exampleReducer, {
    open: false,
    dimmer: undefined,
  });
  const { open, dimmer } = state;

  const { run, isLoading, isError, error, data } = useAxios({ data: [] });

  const [titar, setTitelAr] = useState(namevalar);
  const [titen, setTitelEn] = useState(namevalen);

  const [gtico, setGeticon] = useState(null);

  const isItAllArabic = (s) =>
    !/[^\u0600-\u06FF\u0020-\u0040\u005B-\u0060\u007B-\u007E]/.test(s);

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
    const body = {
      name_ar: titar,
      name_en: titen,
      icon: gtico,
    };
    run(authAxios.put(endpont, body))
      .then(() => {
        success();
        dispatch({ type: "CLOSE_MODAL" });
        reload();
        setGeticon(null);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  return (
    <div className="mx-auto ">
      <ToastContainer />
      <Modal
        dimmer={dimmer}
        closeIcon
        open={open}
        onClose={() =>
          dispatch({ type: "CLOSE_MODAL" }, setGeticon(null), reload())
        }
        className="w-96  "
        trigger={
          <button
            className="py-2"
            onClick={() => dispatch({ type: "OPEN_MODAL", dimmer: "blurring" })}
          >
            {text}
          </button>
        }
      >
        <Modal.Content>
          <p className="text-2xl text-center mx-auto w-80">{title}</p>
          <p className="text-center text-deltext  font-bold py-1  ">
            {titen.length < 5
              ? "يجب أن تكتب أكثر من أربعة أحرف وأن تدرج رمز"
              : titar.length < 5
              ? "يجب أن تكتب أكثر من أربعة أحرف وأن تدرج رمز"
              : (gtico || logo) === null
              ? "يجب أن تكتب أكثر من أربعة أحرف وان تدرج رمز"
              : isItAllArabic(titen)
              ? " تحقق من إدخال البيانات باللغة المطلوبة أو المناسبة"
              : !isItAllArabic(titar)
              ? " تحقق من إدخال البيانات باللغة المطلوبة أو المناسبة"
              : ""}
          </p>

          <input
            onChange={(e) => setTitelAr(e.target.value)}
            className="mx-auto w-80 h-18 flex justify-center text-right my-8 h-14 bg-[#16498614] border-b-2 border-[#878787]  hover:border-[#4B3869] focus:outline-none p-2"
            type="text"
            value={titar}
            placeholder={placeholderar}
          />
          <input
            onChange={(e) => setTitelEn(e.target.value)}
            className="mx-auto w-80 h-18 flex justify-center  my-8 h-14 bg-[#16498614] border-b-2 border-[#878787]  hover:border-[#4B3869] focus:outline-none p-2"
            type="text"
            value={titen}
            placeholder={placeholderen}
          />
          <p className="text-7xl flex justify-center pb-4 text-[#2e0543] ">
            {logo}
          </p>
          <label className="mx-auto w-80 h-12  flex flex-row-reverse justify-between p-2.5  border-maincolor border-2 rounded-lg">
            <div className="hidden">
              <IconModel geticon={setGeticon} />
            </div>
            <div className="break-all overflow-hidden">
              {gtico ? gtico : upload}
            </div>
            <img src={gtico ? checkmark : icon} alt="icon" />
          </label>
        </Modal.Content>
        <Modal.Actions className="border-0 bg-white p-0 m-0">
          <Button
            onClick={
              titen.length < 5
                ? ""
                : titar.length < 5
                ? ""
                : (gtico || logo) === null
                ? ""
                : isItAllArabic(titen)
                ? ""
                : !isItAllArabic(titar)
                ? ""
                : handelsumbit
            }
            className={` " w-80 h-12 mx-auto flex justify-center text-white rounded-lg mb-8  ${
              titar &&
              titen &&
              (gtico || logo) &&
              !isItAllArabic(titen) &&
              isItAllArabic(titar)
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

export default ManagementAmentiessEditModel;
