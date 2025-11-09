const FormInput = ({ bond, label, onChange, message, ...othersProps }) => {
  return (
    <div>
      <label htmlFor={bond}>{label}</label>
      <input id={bond} {...othersProps} onChange={onChange} />
      <p>{message}</p>
    </div>
  );
};

export default FormInput;
