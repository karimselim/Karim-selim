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
      <div className="absolute inset-x-0 bottom-[22%]">
        <img className="rounded-full size-16 my-0 mx-auto shadow-lg" src={user.avatar} alt="img" />
        <div className="font-semibold mt-2 text-lg text-white drop-shadow-md">{user.name}</div>

        {/* Password Input */}
        <div className="mx-auto grid grid-cols-5 w-44 h-8 mt-3 rounded-full backdrop-blur-2xl bg-gray-300/50">
          <input
            ref={inputRef}
            className="text-sm text-white col-start-1 col-span-4 no-outline bg-transparent px-3"
            type="password"
            placeholder="Enter Password"
            onClick={(e) => e.stopPropagation()}
            onKeyDown={keyPress}
            value={password}
            onChange={handleInputChange}
          />
          <div className="col-start-5 col-span-1 flex-center">
            <span className="i-bi:question-square-fill text-white ml-1" />
          </div>
        </div>

        <div mt-2 cursor-pointer text="sm gray-200">
          {sign}
        </div>
      </div>

      {/* buttons */}
      <div className="text-sm fixed bottom-6 inset-x-0 mx-auto flex flex-row space-x-4 w-max">
        <div
          className="hstack flex-col text-white w-24 cursor-pointer"
          onClick={(e) => props.sleepMac(e)}
        >
          <div className="flex-center size-10 bg-gray-700 rounded-full">
            <span className="i-gg:sleep text-[40px]" />
          </div>
          <span>Sleep</span>
        </div>
        <div
          className="hstack flex-col text-white w-24 cursor-pointer"
          onClick={(e) => props.restartMac(e)}
        >
          <div className="flex-center size-10 bg-gray-700 rounded-full">
            <span className="i-ri:restart-line text-4xl" />
          </div>
          <span>Restart</span>
        </div>
        <div
          className="hstack flex-col text-white w-24 cursor-pointer"
          onClick={(e) => props.shutMac(e)}
        >
          <div className="flex-center size-10 bg-gray-700 rounded-full">
            <span className="i-ri:shut-down-line text-4xl" />
          </div>
          <span>Shut Down</span>
        </div>
      </div>
    </div>
  );
}
