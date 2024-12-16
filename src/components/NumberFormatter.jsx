/* eslint-disable react/prop-types */
const formatNumber = (number) => {
  return number.toLocaleString();
};

const NumberFormatter = ({ number }) => {
  return <div>{formatNumber(number)}</div>;
};

export default NumberFormatter;
