const Label = ({ htmlFor, label, layer }) => {
  return (
    <label
      className={`w-full text-[#B0B0B0] font-[400]
      tracking-[-1px] cursor-pointer ${
        layer ? "" : "px-4"
      } py-1 text-[16px]`}
      htmlFor={htmlFor}>
      {label}
    </label>
  );
};

export default Label;
