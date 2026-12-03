import React from "react";
import { format } from "date-fns";
import { wallpapers, user } from "~/configs";
import type { MacActions } from "~/types";

export default function Login(props: MacActions) {
  const [password, setPassword] = useState("");
  const [sign, setSign] = useState("Click to enter");
  const [now, setNow] = useState(new Date());
  const dark = useStore((state) => state.dark);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 10000);
    return () => clearInterval(timer);
  }, []);

  const keyPress = (e: React.KeyboardEvent) => {
    const keyCode = e.key;
    if (keyCode === "Enter") loginHandle();
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    setPassword(e.target.value);
  };

  const loginHandle = () => {
    if (user.password === "" || user.password === password) {
      // not set password or password correct
      props.setLogin(true);
    } else if (password !== "") {
      // password not null and incorrect
      setSign("Incorrect password");
    }
  };

  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      if (["Shift", "Control", "Alt", "Meta", "CapsLock"].includes(e.key)) return;
      if (e.key === "Enter") {
        loginHandle();
        return;
      }
      // like macOS: typing anywhere on the lock screen goes into the password field
      if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey && document.activeElement !== inputRef.current) {
        e.preventDefault();
        setPassword((p) => p + e.key);
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  });

  return (
    <div
      className="size-full login text-center relative"
      style={{
        background: `url(${
          dark ? wallpapers.night : wallpapers.day
        }) center/cover no-repeat`
      }}
      onClick={() => loginHandle()}
      role="main"
      aria-label="Login"
    >
      {/* Clock */}
      <div className="absolute inset-x-0 top-[13%] text-white">
        <div className="text-2xl font-medium drop-shadow-md">
          {format(now, "EEEE, MMMM d")}
        </div>
        <div className="text-8xl font-bold drop-shadow-md leading-tight">
          {format(now, "H:mm")}
        </div>
      </div>

      {/* User block near the bottom */}
      <div className="absolute inset-x-0 bottom-[20%]">
        <img className="rounded-full size-11 my-0 mx-auto shadow-lg" src={user.avatar} alt="" />
        <h1 className="mt-1 text-sm font-normal text-white drop-shadow-md">{user.name}</h1>

        {/* Password Input */}
        <div className="mx-auto w-28 h-6 mt-2 rounded-full backdrop-blur-2xl bg-gray-400/40">
          <input
            ref={inputRef}
            className="size-full text-xs text-white no-outline bg-transparent px-3 text-center placeholder-gray-100/80"
            type="password"
            placeholder="Enter Password"
            aria-label="Password"
            onClick={(e) => e.stopPropagation()}
            onKeyDown={keyPress}
            value={password}
            onChange={handleInputChange}
          />
        </div>

        <div mt-1 cursor-pointer text="xs gray-200">
          {sign}
        </div>
      </div>
    </div>
  );
}
