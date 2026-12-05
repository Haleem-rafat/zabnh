import React from "react";
import { Field } from "formik";
import InputForm from "./InputForm";
import ErrorMessage from "./error-message";

function FormikInput({ label, name, className, placeholder, value, ...props }) {
  return (
    <>
      <Field name={name}>
        {({ form, field }) => {
          const { errors, touched } = form;
          return (
            <div>
              <InputForm
                label={label}
                placeholder={placeholder}
                type={props.type}
                value={value}
                {...field}
                {...props}
              />
              {touched[name] && errors[name] && (
                <ErrorMessage error={errors[name]} />
              )}
            </div>
          );
        }}
      </Field>
    </>
  );
}

export default FormikInput;
