import { Link } from "react-router-dom";
import icon from "../assets/icon.svg";
import account from "../assets/account.svg";

export default function Topbar() {
  return (
    <header className="h-16 bg-gray-950 border-b border-gray-800 flex items-center text-white">
       <div className="flex items-center gap-3 justify-between px-6">
        <div className="flex items-center gap-3 justify-between px-6">
          <div className="w-9 h-9 bg-slate-800 rounded-full p-1.5 flex items-center justify-center">
            <img
              src={icon}
              alt="Icon"
              className="w-full h-full object-contain brightness-0 invert"
            />
          </div>
        </div>
        <h1 className="text-lg font-semibold">
          OpenSentinel
        </h1>
      </div>
      <nav className="flex items-center gap-6 ml-10">
    <Link to="/">Dashboard</Link>
    <Link to="/sshdevices">SSH Devices</Link>
    <a href="https://github.com/alexmarpar/Opensentinel" target="_blank" rel="noopener noreferrer">
      Project Repository
    </a>
<button
  type="button"
  onClick={() =>  window.location.href = "/account"}
  className="flex items-center gap-3 justify-between px-6 py-2 rounded-lg hover:bg-slate-800/40 transition cursor-pointer group"
>
  <div className="w-9 h-9 bg-slate-800 group-hover:bg-slate-700 transition rounded-full p-1.5 flex items-center justify-center">
    <img
      src={account}
      alt="Account Icon"
      className="w-full h-full object-contain brightness-0 invert"
    />
  </div>

  <span className="text-lg font-semibold">
    Account
  </span>
</button>
 </nav>
    </header>
  );
}