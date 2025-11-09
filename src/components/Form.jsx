import { useState, useEffect } from "react";
import FormInput from "./FormInput";

const validate = (input) => {
  const emailRegex = /^\S+@\S+\.\S+$/;
  const passwordRegex = /^(?=.*[a-z])(?=.*[0-9])(?=.*[A-Z]).{9}$/;
  let errors = {};

  if (emailRegex.test(input.email) === false && input.email !== "") {
    errors.email = "It should be a valid email.";
  }
  if (passwordRegex.test(input.password) === false && input.password !== "") {
    errors.password =
      "Password should be 9 characteres and include at least 1 uppercase letter, 1 lowercase letter and 1 number.";
  }

  return errors;
};

const validateCredentials = (input) => {
  const USER_EMAIL = "user@gmail.com";
  const USER_PASSWORD = "ABcd12345";
  let errors = {};

  if (input.email !== "user@gmail.com" || input.password !== "ABcd12345") {
    errors.errorMessage = "incorrect email or password.";
  }
  return errors;
};

const Form = ({ login }) => {
  const [data, setData] = useState({
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState({
    email: "",
    password: "",
    errorMessage: "",
  });
  const inputs = [
    {
      id: 1,
      name: "email",
      type: "text",
      label: "email is: ",
      placeholder: "example: user@gmail.com",
      bond: "first",
      message: errors.email,
    },
    {
      id: 2,
      name: "password",
      type: "password",
      label: "password is: ",
      placeholder: "please enter a password",
      bond: "second",
      message: errors.password,
    },
  ];

  const handleChange = (e) => {
    setData({
      ...data,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setData({
      ...data,
      email: "",
      password: "",
    });

    const credentialsValidated = validateCredentials(data);
    setErrors(credentialsValidated);
    login(data);
  };

  useEffect(() => {
    if (data.email !== "" || data.password !== "") {
      const dataValidated = validate(data);
      setErrors(dataValidated);
    }
  }, [data]);

  const isDisabled =
    !data.email || !data.password || errors.email || errors.password;

  return (
    <>
      {errors.errorMessage && <p>{errors.errorMessage}</p>}
      <form onSubmit={handleSubmit}>
        {inputs.map((input) => {
          return (
            <FormInput
              key={input.id}
              {...input}
              value={data[input.name]}
              onChange={handleChange}
            />
          );
        })}
        <button type="submit" disabled={isDisabled}>
          Submit
        </button>
      </form>
    </>
  );
};

export default Form;
