import { snoozeRinging, split12, stopRinging, useAlarmState } from "./alarmStore";

// The ringing screen lives above every app, not inside the Clock app, so an alarm is never missed
// because Karim was on the home screen or inside something else.
export default function PhoneAlarmRinger() {
  const { alarms, ringingId } = useAlarmState();
  const a = alarms.find((x) => x.id === ringingId);
  if (!a) return null;
  const t = split12(a.h, a.m);
  return (
    <div
      role="alertdialog"
      aria-label="Alarm ringing"
      data-alarm-ringer
      className="fixed inset-0 z-[90] flex flex-col items-center justify-center"
      style={{ background: "rgba(0,0,0,.8)", backdropFilter: "blur(30px)", WebkitBackdropFilter: "blur(30px)", paddingTop: "env(safe-area-inset-top)" }}
    >
      <div className="text-white/60 text-[15px]">{a.label}</div>
      <div className="text-white text-[84px] font-extralight tabular-nums leading-none mt-1">
        {t.t}<span className="text-[34px] ml-2 font-light">{t.p}</span>
      </div>
      <div className="flex flex-col items-center gap-3 mt-12 w-full px-8">
        {a.snooze && (
          <button
            aria-label="Snooze"
            onClick={snoozeRinging}
            className="w-full py-4 rounded-[30px] text-[19px] font-semibold text-black active:scale-95 transition-transform"
            style={{ background: "#ff9f0a", WebkitTapHighlightColor: "transparent" }}
          >Snooze</button>
        )}
        <button
          aria-label="Stop"
          onClick={stopRinging}
          className="w-full py-4 rounded-[30px] text-[19px] font-semibold text-white active:scale-95 transition-transform"
          style={{ background: "rgba(255,255,255,.16)", WebkitTapHighlightColor: "transparent" }}
        >Stop</button>
      </div>
      {a.snooze && <div className="text-white/40 text-[13px] mt-6">{`Snooze ${a.snoozeMin} min`}</div>}
    </div>
  );
}
