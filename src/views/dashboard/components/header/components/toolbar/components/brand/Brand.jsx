import Logo from "./components/Logo";
import Icon from "./components/Icon";
function Brand() {
  return (
    <>
      <div className="flex items-center gap-1">
        <Logo />
        <Icon />
      </div>
    </>
  );
}

export default Brand;
