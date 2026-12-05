import { ErrorMessage, Field } from "formik";
import React from "react";
import PhoneInput from "react-phone-input-2";

const PhoneForm = ({
  label,
  name,
  className,
  placeholder,
  value,
  ...props
}) => {
  return (
    <div>
      <Field name={name}>
        {({ form, field }) => {
          const { errors, touched } = form;
          return (
            <div>
              <PhoneInput
                country={"sa"}
                // type={type}
                placeholder={placeholder}
                value={value}
                {...props}
                {...field}
                // onChange={(phone) => setphone(phone)}
              />
              {touched[name] && errors[name] && (
                <ErrorMessage error={errors[name]} />
              )}
            </div>
          );
        }}
      </Field>
    </div>
  );
};

export default PhoneForm;
