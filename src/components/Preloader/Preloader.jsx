import "./Preloader.scss";

function Preloader() {
  return (
    <div className="preloader">
      <img
        className="preloader-svg"
        src="/src/assets/gears-spinner.svg"
        alt="Loading..."
      />
    </div>
  );
}

export default Preloader;
