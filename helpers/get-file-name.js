module.exports = () => {
  days = new Date();
  years = new Date().getFullYear();
  month = new Date().getMonth();
  hours = days.getHours();
  mins = days.getMinutes();
  secs = days.getSeconds();
  mls = days.getMilliseconds();

  return `${years}${month}${days.getDate()}${hours}${mins}${secs}${mls}${parseInt(
    Math.random() * 100
  )}`;
};
